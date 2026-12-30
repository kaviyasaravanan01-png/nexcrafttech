// DRAFT PLACEHOLDER CURRICULUM - replace with verified NexCraft metrics, fees, and syllabi before launch
// DRAFT PLACEHOLDER CONTENT — replace with verified NexCraft metrics, fees & outcomes before launch

import { NEW_ACADEMY_COURSES } from "./academyNewCourses";

export type CourseMode = "Online" | "Offline (Chennai)" | "Hybrid";
export type LearningPathId = "certification" | "diploma" | "advanced";
export type FaqCategory = "General" | "Academics & Curriculum" | "Placements & Internships";

export interface SyllabusModule {
  id?: string;
  title: string;
  hours?: string;
  summary?: string;
  deliverable?: string;
  topics: string[];
}

export interface CapstoneProject {
  title: string;
  industry?: string;
  problem: string;
  approach?: string;
  tools: string[];
  outcome: string;
  image?: string;
}

export interface CourseFAQ {
  q: string;
  a: string;
  category?: FaqCategory;
}

export interface TrustMetric {
  value: string;
  label: string;
  sublabel: string;
}

export interface IconCard {
  icon: string;
  title: string;
  description: string;
}

export interface CourseOverview {
  intro: string;
  topicsSummary: string;
  roadmapParagraph: string;
  idealCandidates: string;
  eligibility: string;
  industriesHiring: string[];
  whyNexCraft: { title: string; paragraphs: string[] };
}

export interface DualCertification {
  primaryTitle: string;
  secondaryTitle: string;
  credentialNote: string;
}

export interface LearningHub {
  title: string;
  subtitle: string;
  features: IconCard[];
}

export interface AdvantageItem {
  title: string;
  description: string;
  bullets?: string[];
}

export interface EnrollmentStep {
  step: string;
  title: string;
  description: string;
}

export interface CareerTransition {
  metric: string;
  label: string;
}

export interface EmployerQuote {
  company: string;
  person: string;
  role: string;
  quote: string;
}

export interface ReferralBanner {
  title: string;
  description: string;
  cta: string;
}

export interface CoursePathCard {
  id: LearningPathId;
  name: string;
  duration: string;
  popular: boolean;
  outcome: string;
  points: string[];
}

export interface LearningPath {
  id: LearningPathId;
  name: string;
  duration: string;
  popular: boolean;
  outcome: string;
  points: string[];
}

export interface School {
  slug: string;
  name: string;
  fullName: string;
  summary: string;
  heroImage: string;
  tools: string[];
  outcomes: string[];
  crossListedSlugs?: string[];
}

export interface Course {
  slug: string;
  schoolSlug: string;
  title: string;
  duration: string;
  modes: CourseMode[];
  summary: string;
  outcome: string;
  learningPaths: LearningPathId[];
  tools: string[];
  modules: SyllabusModule[];
  projects: CapstoneProject[];
  careerRoles: string[];
  faqs: CourseFAQ[];
  heroImage: string;
  rating: string;
  featured: boolean;
  tagline?: string;
  heroBadges?: string[];
  heroDescription?: string[];
  trustMetrics?: TrustMetric[];
  keyHighlights?: IconCard[];
  overview?: CourseOverview;
  dualCertification?: DualCertification;
  learningHub?: LearningHub;
  advantageItems?: AdvantageItem[];
  enrollmentSteps?: EnrollmentStep[];
  careerTransitions?: CareerTransition[];
  employerQuotes?: EmployerQuote[];
  referralBanner?: ReferralBanner;
  pathCards?: CoursePathCard[];
}

export const ACADEMY_EMAIL = "hello@nexcrafttech.com";
export const ACADEMY_PHONE = "+91 87785 85263";
export const ACADEMY_PHONE_TEL = "+918778585263";
export const ACADEMY_ADDRESS = "17/6 Bharathiyar Street, MGR Nagar, Chennai 600078";

export const ACADEMY_MODES: CourseMode[] = ["Online", "Offline (Chennai)", "Hybrid"];

export const LEARNING_PATHS: LearningPath[] = [
  { id: "certification", name: "Certification Track", duration: "4 Months", popular: false, outcome: "Portfolio + 2 Capstones", points: ["Core skills and guided labs", "2 capstone projects", "Verified certificate", "Mentor-reviewed portfolio pack"] },
  { id: "diploma", name: "Diploma + Internship", duration: "6 Months", popular: true, outcome: "Live Internship + Mock Panels", points: ["Full curriculum", "2-month live internship", "1:1 mock interviews and portfolio review", "Internship log with mock panel feedback"] },
  { id: "advanced", name: "Advanced Career Track", duration: "10 Months", popular: false, outcome: "Production Deployment + Placement Mentorship", points: ["Deep specialization", "Production-style deployment", "Dedicated placement mentorship", "Placement support through first interviews"] },
];

export const SCHOOLS: School[] = [
  {
    "slug": "technology-ai",
    "name": "School of Technology & AI",
    "fullName": "NexCraft School of Technology & AI",
    "summary": "Data, AI, software, cloud, and security tracks with labs, mentor reviews, and capstone projects.",
    "heroImage": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    "tools": [
      "Python",
      "SQL",
      "Power BI",
      "LangChain",
      "AWS",
      "Docker"
    ],
    "outcomes": [
      "Data and AI roles",
      "Full-stack and cloud roles",
      "Security analyst pathways"
    ]
  },
  {
    "slug": "management",
    "name": "School of Management & Analytics",
    "fullName": "NexCraft School of Management & Analytics",
    "summary": "Business, marketing, product, and sports analytics programmes for decision-focused careers.",
    "heroImage": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    "tools": [
      "SQL",
      "Excel",
      "Power BI",
      "Google Analytics",
      "Python"
    ],
    "outcomes": [
      "Analyst and associate roles",
      "Product and marketing analytics",
      "Business decision support"
    ]
  },
  {
    "slug": "finance",
    "name": "School of Finance",
    "fullName": "NexCraft School of Finance",
    "summary": "Investment, valuation, modelling, and exam-oriented finance analytics with case work.",
    "heroImage": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    "tools": [
      "Excel",
      "Financial modelling",
      "Power BI",
      "SQL",
      "Python"
    ],
    "outcomes": [
      "Analyst and research roles",
      "Modelling and valuation work",
      "Exam-oriented finance preparation"
    ]
  },
  {
    "slug": "animation-design",
    "name": "School of Animation & Design",
    "fullName": "NexCraft School of Animation & Design",
    "summary": "Animation, VFX, game, visualisation, and fashion CAD tracks built around portfolio projects.",
    "heroImage": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    "tools": [
      "Blender",
      "After Effects",
      "Premiere Pro",
      "Unity",
      "AutoCAD"
    ],
    "outcomes": [
      "Animation and VFX portfolios",
      "Game and visualisation work",
      "Design production roles"
    ]
  },
  {
    "slug": "media-communications",
    "name": "School of Media & Communications",
    "fullName": "NexCraft School of Media & Communications",
    "summary": "Advertising, journalism, events, photography, languages, and spoken communication.",
    "heroImage": "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1200&q=80",
    "tools": [
      "Premiere Pro",
      "Canva",
      "DSLR workflow",
      "Presentation labs"
    ],
    "outcomes": [
      "Media production roles",
      "Communication and PR pathways",
      "Language and accent labs"
    ]
  },
  {
    "slug": "digital-learning",
    "name": "School of Digital Learning",
    "fullName": "NexCraft School of Digital Learning",
    "summary": "Online-first flagship tracks for learners who need live remote classes with the same project reviews.",
    "heroImage": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    "tools": [
      "Python",
      "SQL",
      "Power BI",
      "Security labs",
      "Excel"
    ],
    "outcomes": [
      "Remote-friendly flagship tracks",
      "Live mentor reviews",
      "The same capstone standard as campus batches"
    ],
    "crossListedSlugs": [
      "data-science-and-artificial-intelligence",
      "cyber-security-and-ethical-hacking",
      "investment-banking-and-financial-analytics",
      "digital-marketing-and-artificial-intelligence",
      "business-analytics-and-artificial-intelligence"
    ]
  },
  {
    "slug": "corporate-training",
    "name": "Corporate Training",
    "fullName": "NexCraft Corporate Training",
    "summary": "Team programmes for decision-making, visualisation, generative AI, security, finance, and custom cohorts.",
    "heroImage": "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
    "tools": [
      "Power BI",
      "Excel",
      "Python",
      "GenAI tools",
      "Security playbooks"
    ],
    "outcomes": [
      "Team upskilling",
      "Custom cohort design",
      "Workplace project pilots"
    ]
  }
];

export const COURSES: Course[] = [
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "data-science-and-artificial-intelligence",
    "schoolSlug": "technology-ai",
    "title": "Data Science and Artificial Intelligence",
    "summary": "A flagship path from spreadsheets and SQL to machine learning, generative AI, and agent workflows.",
    "outcome": "Build analyst-to-AI projects with Python, BI, machine learning, and RAG systems.",
    "tools": [
      "Excel",
      "SQL",
      "BigQuery",
      "Python",
      "Power BI",
      "Tableau",
      "scikit-learn",
      "LangChain"
    ],
    "modules": [
      {
        "title": "Spreadsheets & Analytics Foundations",
        "topics": [
          "Advanced formulas",
          "Pivot tables & charts",
          "Data analysis techniques",
          "Interactive dashboards",
          "Google Sheets collaboration"
        ]
      },
      {
        "title": "SQL & Cloud Databases",
        "topics": [
          "Cloud database fundamentals",
          "Data warehouse concepts",
          "Google BigQuery basics",
          "Querying cloud datasets",
          "Managed database workflows"
        ]
      },
      {
        "title": "Python for Data Science",
        "topics": [
          "Pandas DataFrame operations",
          "Data cleaning",
          "Exploratory data analysis (EDA)",
          "Data visualization fundamentals (Matplotlib/Seaborn)",
          "Working with web APIs"
        ]
      },
      {
        "title": "Business Intelligence (Power BI / Tableau)",
        "topics": [
          "Power BI fundamentals",
          "Power Query transformations",
          "Data modeling & relationships",
          "DAX calculations & measures",
          "Interactive BI dashboards"
        ]
      },
      {
        "title": "Statistics & Experimentation",
        "topics": [
          "Hypothesis testing",
          "Confidence intervals & significance",
          "A/B testing methodology",
          "Statistical decision making",
          "Business experiment analysis"
        ]
      },
      {
        "title": "Machine Learning",
        "topics": [
          "ML workflow",
          "Data preprocessing",
          "Feature engineering",
          "Train/validation/test split",
          "Cross-validation",
          "Logistic regression",
          "Confusion matrix",
          "Precision/recall/F1",
          "ROC & AUC",
          "Decision trees",
          "Random forests",
          "Boosting & ensembles",
          "Feature importance & explainability",
          "Hyperparameter tuning",
          "KNN",
          "K-means clustering",
          "Unsupervised learning"
        ]
      },
      {
        "title": "Time Series & Forecasting",
        "topics": [
          "Time series fundamentals",
          "Trend & seasonality",
          "Preprocessing",
          "Forecasting models",
          "Evaluation metrics"
        ]
      },
      {
        "title": "Deep Learning & NLP",
        "topics": [
          "Sequential data",
          "RNNs & LSTM architecture",
          "Sequence modeling",
          "Word embeddings & context",
          "Attention mechanisms",
          "Transformer architecture basics",
          "Modern NLP applications"
        ]
      },
      {
        "title": "Generative AI",
        "topics": [
          "GenAI fundamentals",
          "LLM basics",
          "Transformer-based LMs",
          "Capabilities & limitations",
          "Prompt engineering",
          "Zero/few-shot prompting",
          "Embeddings & vector search",
          "RAG architecture & retrieval pipelines",
          "Fine-tuning fundamentals",
          "LLM evaluation methods",
          "Responsible AI principles"
        ]
      },
      {
        "title": "Agentic AI",
        "topics": [
          "AI agent fundamentals",
          "Tool calling & integration",
          "Agent reasoning patterns",
          "Multi-step agent workflows",
          "Building autonomous agents"
        ]
      },
      {
        "title": "End-to-End Industry Projects",
        "topics": [
          "CO2 Emission Prediction in Automobiles",
          "Predictive Analysis for E-Commerce Success",
          "Advanced Phishing Detection",
          "Decoding Public Sentiment",
          "Predicting Amazon Book Genres",
          "Visualizing Entertainment in Tableau"
        ]
      }
    ],
    "projects": [
      {
        "title": "CO2 Emission Prediction in Automobiles",
        "problem": "Estimate vehicle emissions from engineering and usage features.",
        "tools": [
          "Python",
          "scikit-learn"
        ],
        "outcome": "A regression notebook with error analysis and a short recommendation note."
      },
      {
        "title": "Predictive Analysis for E-Commerce Success",
        "problem": "Identify orders and customers at risk using historical sales data.",
        "tools": [
          "Python",
          "SQL",
          "Power BI"
        ],
        "outcome": "A forecast dashboard with weekly demand and stock-risk signals."
      },
      {
        "title": "Advanced Phishing Detection",
        "problem": "Classify suspicious messages and URLs before they reach users.",
        "tools": [
          "Python",
          "NLP"
        ],
        "outcome": "A detection model with precision/recall review and failure cases."
      },
      {
        "title": "Decoding Public Sentiment",
        "problem": "Turn public comments into themes a product or policy team can act on.",
        "tools": [
          "Python",
          "NLP",
          "Tableau"
        ],
        "outcome": "A sentiment report with topic clusters and example quotes."
      }
    ],
    "careerRoles": [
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
      "Agentic AI Developer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Data Science and Artificial Intelligence?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Data Science and Artificial Intelligence?",
        "a": "Build analyst-to-AI projects with Python, BI, machine learning, and RAG systems. Capstone work includes CO2 Emission Prediction in Automobiles, Predictive Analysis for E-Commerce Success, Advanced Phishing Detection, Decoding Public Sentiment."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "generative-ai-and-agentic-ai-development",
    "schoolSlug": "technology-ai",
    "title": "Generative AI and Agentic AI Development",
    "summary": "Design copilots, retrieval pipelines, and tool-using agents that stay grounded in real documents.",
    "outcome": "Build a RAG-based chatbot, a basic autonomous agent, and a capstone generative AI application.",
    "tools": [
      "Python",
      "a framework such as LangChain",
      "a vector database (e.g. FAISS or Chroma)",
      "an LLM provider API (your own API access)"
    ],
    "modules": [
      {
        "title": "LLM Foundations",
        "summary": "Outcome: Explain how an LLM processes and generates text.",
        "topics": [
          "How transformers and large language models work (conceptually)",
          "Tokens, embeddings, and context windows",
          "Strengths and limitations of LLMs"
        ]
      },
      {
        "title": "Prompt Engineering",
        "summary": "Outcome: Write effective, reliable prompts for a given task.",
        "topics": [
          "Structured prompting techniques",
          "Few-shot and zero-shot prompting",
          "Common failure modes and how to avoid them"
        ]
      },
      {
        "title": "Retrieval-Augmented Generation (RAG)",
        "summary": "Outcome: Build a system that answers questions from your own documents.",
        "topics": [
          "Vector embeddings and vector databases",
          "Document chunking and retrieval",
          "Building a basic RAG pipeline"
        ]
      },
      {
        "title": "Agentic AI",
        "summary": "Outcome: Build a simple agent that can use tools to complete a task.",
        "topics": [
          "What makes an AI system \"agentic\" (tool use, multi-step reasoning)",
          "Agent frameworks and architecture patterns",
          "Giving an agent access to tools/functions"
        ]
      },
      {
        "title": "Fine-Tuning & Evaluation Basics",
        "summary": "Outcome: Understand how to evaluate whether an AI system is performing well.",
        "topics": [
          "When fine-tuning is (and isn't) the right approach",
          "Basic evaluation methods for LLM outputs"
        ]
      },
      {
        "title": "APIs & Integration",
        "summary": "Outcome: Call an LLM API from your own code and handle responses correctly.",
        "topics": [
          "Working with LLM provider APIs",
          "Handling API keys, rate limits, and costs responsibly",
          "Integrating an LLM into a simple application"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "Outcome: A deployed generative AI application for your portfolio.",
        "topics": [
          "Build a working RAG chatbot or a simple autonomous agent",
          "Present the working application"
        ]
      }
    ],
    "projects": [
      {
        "title": "A RAG-based chatbot answering questions from a document set",
        "problem": "A RAG-based chatbot answering questions from a document set",
        "tools": [
          "Python",
          "a framework such as LangChain",
          "a vector database (e.g. FAISS or Chroma)",
          "an LLM provider API (your own API access)"
        ],
        "outcome": "A RAG-based chatbot answering questions from a document set"
      },
      {
        "title": "A basic autonomous agent that performs a multi-step task",
        "problem": "A basic autonomous agent that performs a multi-step task",
        "tools": [
          "Python",
          "a framework such as LangChain",
          "a vector database (e.g. FAISS or Chroma)",
          "an LLM provider API (your own API access)"
        ],
        "outcome": "A basic autonomous agent that performs a multi-step task"
      },
      {
        "title": "Capstone generative AI application combining both",
        "problem": "Capstone generative AI application combining both",
        "tools": [
          "Python",
          "a framework such as LangChain",
          "a vector database (e.g. FAISS or Chroma)",
          "an LLM provider API (your own API access)"
        ],
        "outcome": "Capstone generative AI application combining both"
      }
    ],
    "careerRoles": [
      "Generative AI Engineer",
      "LLM Application Developer",
      "RAG Developer",
      "Agentic AI Developer",
      "AI Application Developer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Generative AI and Agentic AI Development?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Generative AI and Agentic AI Development?",
        "a": "Capstone work includes RAG-based chatbot, basic autonomous agent, capstone generative AI application."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "cyber-security-and-ethical-hacking",
    "schoolSlug": "technology-ai",
    "title": "Cyber Security and Ethical Hacking",
    "summary": "Learn defensive security, ethical testing habits, and incident notes for entry-level security roles.",
    "outcome": "Produce a network scan report, a web application vulnerability review, and an incident-response note.",
    "tools": [
      "Linux",
      "Nmap",
      "Wireshark",
      "Burp Suite",
      "OWASP ZAP"
    ],
    "modules": [
      {
        "title": "Foundations",
        "summary": "Outcome: Understand the legal and technical groundwork before any hands-on testing.",
        "topics": [
          "Networking fundamentals (TCP/IP, ports, protocols)",
          "Linux command-line basics",
          "Authorization, scope, and legal boundaries of ethical hacking"
        ]
      },
      {
        "title": "Reconnaissance",
        "summary": "Outcome: Gather information about a system using ethical, authorized methods only.",
        "topics": [
          "Passive and active information gathering",
          "OSINT (open-source intelligence) techniques",
          "Footprinting a target system (within an authorized lab)"
        ]
      },
      {
        "title": "Scanning & Enumeration",
        "summary": "Outcome: Perform a structured network scan and interpret the results.",
        "topics": [
          "Network scanning with Nmap",
          "Service and version detection",
          "Identifying open ports and running services"
        ]
      },
      {
        "title": "System & Web Application Attacks",
        "summary": "Outcome: Recognize and explain common web application vulnerabilities.",
        "topics": [
          "OWASP Top 10 vulnerabilities explained",
          "Common web attack types (SQL injection, XSS, etc.) in a lab setting",
          "Basic vulnerability identification"
        ]
      },
      {
        "title": "Wireless & Network Security",
        "summary": "Outcome: Understand common wireless security risks and mitigations.",
        "topics": [
          "Wireless security basics and common weaknesses",
          "Network segmentation and defensive basics"
        ]
      },
      {
        "title": "Tools Practice",
        "summary": "Outcome: Use industry-standard tools to analyze traffic and test web applications.",
        "topics": [
          "Packet analysis with Wireshark",
          "Intercepting and inspecting requests with Burp Suite",
          "Basic use of OWASP ZAP"
        ]
      },
      {
        "title": "Reporting",
        "summary": "Outcome: Write a professional security findings report.",
        "topics": [
          "Structuring a vulnerability findings report",
          "Communicating technical risk clearly"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "Outcome: A complete vulnerability assessment report for your portfolio.",
        "topics": [
          "Conduct a vulnerability assessment on a provided lab environment",
          "Document findings in a formal report"
        ]
      }
    ],
    "projects": [
      {
        "title": "Network scan and findings report",
        "problem": "Network scan and findings report",
        "tools": [
          "Linux",
          "Nmap",
          "Wireshark",
          "Burp Suite",
          "OWASP ZAP"
        ],
        "outcome": "Network scan and findings report"
      },
      {
        "title": "Web application vulnerability review",
        "problem": "Web application vulnerability review",
        "tools": [
          "Linux",
          "Nmap",
          "Wireshark",
          "Burp Suite",
          "OWASP ZAP"
        ],
        "outcome": "Web application vulnerability review"
      },
      {
        "title": "Incident-response note documenting a simulated issue",
        "problem": "Incident-response note documenting a simulated issue",
        "tools": [
          "Linux",
          "Nmap",
          "Wireshark",
          "Burp Suite",
          "OWASP ZAP"
        ],
        "outcome": "Incident-response note documenting a simulated issue"
      }
    ],
    "careerRoles": [
      "Security Analyst",
      "Junior SOC Associate",
      "Application Security Associate",
      "IT Security Executive"
    ],
    "heroImage": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Cyber Security and Ethical Hacking?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Cyber Security and Ethical Hacking?",
        "a": "Capstone work includes Network scan and findings report, web application vulnerability review, incident-response note."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "cloud-computing-and-devops",
    "schoolSlug": "technology-ai",
    "title": "Cloud Computing and DevOps",
    "summary": "Deploy and operate applications with Linux, containers, CI, and cloud basics.",
    "outcome": "Deploy a Dockerized application, build a CI/CD pipeline, and ship a cloud-hosted capstone project.",
    "tools": [
      "AWS/Azure/GCP (your own free-tier account)",
      "Docker",
      "Kubernetes",
      "Jenkins or GitHub Actions",
      "Terraform"
    ],
    "modules": [
      {
        "title": "Cloud Fundamentals",
        "summary": "Outcome: Navigate a cloud console and understand core service categories.",
        "topics": [
          "IaaS, PaaS, and SaaS models explained",
          "Overview of AWS, Azure, and GCP",
          "Setting up and securing your own free-tier cloud account"
        ]
      },
      {
        "title": "Core Compute & Storage",
        "summary": "Outcome: Launch and secure a virtual machine and storage bucket.",
        "topics": [
          "Virtual machines (EC2 or equivalent)",
          "Object storage (S3 or equivalent)",
          "Basic networking: VPCs, subnets, security groups"
        ]
      },
      {
        "title": "Containers (Docker)",
        "summary": "Outcome: Containerize an application and run it locally.",
        "topics": [
          "Images, containers, and Dockerfiles",
          "Building and running your own container images",
          "Docker Compose for multi-container setups"
        ]
      },
      {
        "title": "Orchestration (Kubernetes Basics)",
        "summary": "Outcome: Deploy a containerized application using Kubernetes fundamentals.",
        "topics": [
          "Pods, deployments, and services",
          "Scaling and basic configuration",
          "Running a containerized app on a Kubernetes cluster"
        ]
      },
      {
        "title": "CI/CD Pipelines",
        "summary": "Outcome: Set up a working CI/CD pipeline for a sample project.",
        "topics": [
          "Continuous integration concepts",
          "Building a pipeline with Jenkins or GitHub Actions",
          "Automated build, test, and deploy stages"
        ]
      },
      {
        "title": "Infrastructure as Code",
        "summary": "Outcome: Provision cloud infrastructure using code instead of manual setup.",
        "topics": [
          "Introduction to Terraform",
          "Writing basic infrastructure definitions",
          "Applying and managing infrastructure changes"
        ]
      },
      {
        "title": "Monitoring & Cost Basics",
        "summary": "Outcome: Monitor a deployed application and avoid unexpected cloud charges.",
        "topics": [
          "Basic monitoring and logging concepts",
          "Understanding and managing cloud cost in a free-tier account"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "Outcome: A live, containerized, CI/CD-deployed project for your portfolio.",
        "topics": [
          "Deploy a containerized application with a working CI/CD pipeline",
          "Present the deployment setup and pipeline"
        ]
      }
    ],
    "projects": [
      {
        "title": "Dockerized application deployment",
        "problem": "Dockerized application deployment",
        "tools": [
          "AWS/Azure/GCP (your own free-tier account)",
          "Docker",
          "Kubernetes",
          "Jenkins or GitHub Actions",
          "Terraform"
        ],
        "outcome": "Dockerized application deployment"
      },
      {
        "title": "CI/CD pipeline connecting GitHub to a cloud deployment",
        "problem": "CI/CD pipeline connecting GitHub to a cloud deployment",
        "tools": [
          "AWS/Azure/GCP (your own free-tier account)",
          "Docker",
          "Kubernetes",
          "Jenkins or GitHub Actions",
          "Terraform"
        ],
        "outcome": "CI/CD pipeline connecting GitHub to a cloud deployment"
      },
      {
        "title": "Cloud-hosted capstone project with monitoring basics",
        "problem": "Cloud-hosted capstone project with monitoring basics",
        "tools": [
          "AWS/Azure/GCP (your own free-tier account)",
          "Docker",
          "Kubernetes",
          "Jenkins or GitHub Actions",
          "Terraform"
        ],
        "outcome": "Cloud-hosted capstone project with monitoring basics"
      }
    ],
    "careerRoles": [
      "Cloud Associate",
      "DevOps Engineer",
      "Site Reliability Associate",
      "Platform Support Engineer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Cloud Computing and DevOps?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Cloud Computing and DevOps?",
        "a": "Capstone work includes Dockerized application deployment, CI/CD pipeline setup, cloud-hosted capstone project."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "java-and-javascript-full-stack-development",
    "schoolSlug": "technology-ai",
    "title": "Java and JavaScript Full Stack Development",
    "summary": "Build browser apps and Java services with shared data models, auth, and deployment habits.",
    "outcome": "Build a REST API with Spring Boot, a CRUD app with a React frontend, and a full-stack capstone application.",
    "tools": [
      "IntelliJ IDEA / Eclipse",
      "Spring Boot",
      "MySQL",
      "PostgreSQL",
      "React",
      "Postman",
      "Git & GitHub",
      "JUnit"
    ],
    "modules": [
      {
        "title": "Core Java",
        "summary": "Outcome: Write clean, object-oriented Java programs.",
        "topics": [
          "Variables, data types, and control structures",
          "Object-oriented programming: classes, inheritance, polymorphism",
          "Collections framework (List, Set, Map)",
          "Exception handling"
        ]
      },
      {
        "title": "Advanced Java",
        "summary": "Outcome: Build a Java program that reads/writes to a database.",
        "topics": [
          "Multithreading basics",
          "JDBC for database connectivity",
          "Java 8+ features: streams, lambda expressions, Optional"
        ]
      },
      {
        "title": "Spring & Spring Boot",
        "summary": "Outcome: Build a working REST API using Spring Boot.",
        "topics": [
          "Spring core concepts: dependency injection, beans",
          "Building REST APIs with Spring Boot",
          "Spring Data JPA for database access",
          "Exception handling and validation in Spring"
        ]
      },
      {
        "title": "SQL & Database Design",
        "summary": "Outcome: Design and query a relational database confidently.",
        "topics": [
          "Relational schema design and normalization",
          "Joins, aggregate functions, subqueries",
          "Indexing and basic query optimization",
          "Transactions and data integrity"
        ]
      },
      {
        "title": "Frontend (JavaScript & React)",
        "summary": "Outcome: Build a React frontend that consumes your own API.",
        "topics": [
          "JavaScript ES6+ fundamentals",
          "DOM manipulation and events",
          "React components, hooks, and state",
          "Connecting a React frontend to a REST API"
        ]
      },
      {
        "title": "Full-Stack Integration",
        "summary": "Outcome: A working full-stack app with frontend and backend talking to each other.",
        "topics": [
          "Connecting Spring Boot backend with React frontend",
          "CORS, API contracts, and data flow between layers",
          "Handling authentication across frontend and backend"
        ]
      },
      {
        "title": "Engineering Practice",
        "summary": "Outcome: Follow a professional development workflow end-to-end.",
        "topics": [
          "Git branching and code review workflow",
          "Unit testing with JUnit",
          "Debugging and logging practices"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "Outcome: A deployed full-stack Java/React project for your portfolio.",
        "topics": [
          "Plan, build, and deploy a full Java + React application",
          "Trainer review and portfolio presentation"
        ]
      }
    ],
    "projects": [
      {
        "title": "REST API built with Spring Boot and connected to a database",
        "problem": "REST API built with Spring Boot and connected to a database",
        "tools": [
          "IntelliJ IDEA / Eclipse",
          "Spring Boot",
          "MySQL",
          "PostgreSQL",
          "React",
          "Postman",
          "Git & GitHub",
          "JUnit"
        ],
        "outcome": "REST API built with Spring Boot and connected to a database"
      },
      {
        "title": "CRUD application with a React frontend",
        "problem": "CRUD application with a React frontend",
        "tools": [
          "IntelliJ IDEA / Eclipse",
          "Spring Boot",
          "MySQL",
          "PostgreSQL",
          "React",
          "Postman",
          "Git & GitHub",
          "JUnit"
        ],
        "outcome": "CRUD application with a React frontend"
      },
      {
        "title": "Full-stack capstone application combining Java backend and React frontend",
        "problem": "Full-stack capstone application combining Java backend and React frontend",
        "tools": [
          "IntelliJ IDEA / Eclipse",
          "Spring Boot",
          "MySQL",
          "PostgreSQL",
          "React",
          "Postman",
          "Git & GitHub",
          "JUnit"
        ],
        "outcome": "Full-stack capstone application combining Java backend and React frontend"
      }
    ],
    "careerRoles": [
      "Full Stack Developer",
      "Java Developer",
      "Frontend Developer",
      "Backend Developer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Java and JavaScript Full Stack Development?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Java and JavaScript Full Stack Development?",
        "a": "Capstone work includes REST API built with Spring Boot, CRUD application with a React frontend, full-stack capstone application."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "big-data-aws-and-hadoop",
    "schoolSlug": "technology-ai",
    "title": "Big Data, AWS and Hadoop",
    "summary": "Move from warehouse basics to distributed storage, Spark jobs, and AWS data services.",
    "outcome": "Complete an HDFS/Spark processing task, build an AWS-based data pipeline, and deliver a capstone data analysis.",
    "tools": [
      "Hadoop",
      "Spark",
      "AWS (S3, EMR — your own free-tier account)",
      "Hive"
    ],
    "modules": [
      {
        "title": "Big Data Fundamentals",
        "summary": "Outcome: Explain where and why big data tools are used.",
        "topics": [
          "The 3 Vs: volume, velocity, variety",
          "Real-world big data use cases across industries",
          "Overview of the big data ecosystem"
        ]
      },
      {
        "title": "Hadoop Ecosystem",
        "summary": "Outcome: Understand how distributed storage and processing work in Hadoop.",
        "topics": [
          "HDFS architecture and file storage",
          "MapReduce programming model basics",
          "Hadoop cluster concepts"
        ]
      },
      {
        "title": "Spark Fundamentals",
        "summary": "Outcome: Process a dataset using Spark's core abstractions.",
        "topics": [
          "RDDs (Resilient Distributed Datasets)",
          "DataFrames and Spark SQL basics",
          "Transformations and actions"
        ]
      },
      {
        "title": "AWS for Big Data",
        "summary": "Outcome: Run a data processing job on AWS using your own free-tier account.",
        "topics": [
          "S3 for data storage",
          "EMR (Elastic MapReduce) basics",
          "Running Spark jobs on AWS infrastructure"
        ]
      },
      {
        "title": "Data Pipelines",
        "summary": "Outcome: Design a simple batch data pipeline.",
        "topics": [
          "Batch processing concepts",
          "Pipeline design basics (ingestion, transformation, output)"
        ]
      },
      {
        "title": "Querying with Hive & Spark SQL",
        "summary": "Outcome: Query large datasets using Hive or Spark SQL.",
        "topics": [
          "Writing SQL-style queries over big data",
          "Table structures in Hive"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "Outcome: A complete big-data processing project for your portfolio.",
        "topics": [
          "Process a public dataset end-to-end: ingest, transform, analyze",
          "Present findings and pipeline design"
        ]
      }
    ],
    "projects": [
      {
        "title": "HDFS/Spark data processing task on a public dataset",
        "problem": "HDFS/Spark data processing task on a public dataset",
        "tools": [
          "Hadoop",
          "Spark",
          "AWS (S3, EMR — your own free-tier account)",
          "Hive"
        ],
        "outcome": "HDFS/Spark data processing task on a public dataset"
      },
      {
        "title": "AWS-based data pipeline",
        "problem": "AWS-based data pipeline",
        "tools": [
          "Hadoop",
          "Spark",
          "AWS (S3, EMR — your own free-tier account)",
          "Hive"
        ],
        "outcome": "AWS-based data pipeline"
      },
      {
        "title": "Capstone data analysis project with findings summary",
        "problem": "Capstone data analysis project with findings summary",
        "tools": [
          "Hadoop",
          "Spark",
          "AWS (S3, EMR — your own free-tier account)",
          "Hive"
        ],
        "outcome": "Capstone data analysis project with findings summary"
      }
    ],
    "careerRoles": [
      "Big Data Engineer",
      "Data Engineer",
      "AWS Data Associate",
      "Analytics Engineer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Big Data, AWS and Hadoop?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Big Data, AWS and Hadoop?",
        "a": "Capstone work includes HDFS/Spark data processing task, AWS-based data pipeline, capstone data analysis project."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "full-stack-web-development",
    "schoolSlug": "technology-ai",
    "title": "Full Stack Web Development",
    "summary": "Ship React and Next.js apps with APIs, auth, and a database.",
    "outcome": "Build an e-commerce frontend, a REST API backend with auth, and a full-stack capstone app deployed live.",
    "tools": [
      "VS Code",
      "Git & GitHub",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Postman"
    ],
    "modules": [
      {
        "title": "HTML5 & CSS Foundations",
        "summary": "Outcome: Build a fully responsive static webpage from scratch.",
        "topics": [
          "Semantic HTML structure and accessibility basics",
          "CSS box model, positioning, and responsive units",
          "Flexbox and Grid layout systems",
          "Mobile-first responsive design"
        ]
      },
      {
        "title": "JavaScript Fundamentals",
        "summary": "Outcome: Build an interactive, data-driven page without a framework.",
        "topics": [
          "Variables, functions, and control flow",
          "DOM selection and manipulation",
          "Events and event delegation",
          "ES6+ features: arrow functions, destructuring, modules",
          "Asynchronous JS: promises, async/await, fetch API"
        ]
      },
      {
        "title": "Frontend Framework (React)",
        "summary": "Outcome: Build a multi-page single-page application in React.",
        "topics": [
          "Components, props, and JSX",
          "State management with hooks (useState, useEffect)",
          "Component composition and reusability",
          "Routing with React Router",
          "Consuming REST APIs from the frontend"
        ]
      },
      {
        "title": "Backend Development (Node.js & Express)",
        "summary": "Outcome: Build a working REST API with multiple endpoints.",
        "topics": [
          "Node.js runtime and module system",
          "Express routing and middleware",
          "REST API design principles (resources, status codes, versioning)",
          "Request validation and error handling"
        ]
      },
      {
        "title": "Databases",
        "summary": "Outcome: Connect an API to a real database with working CRUD operations.",
        "topics": [
          "Relational modeling with SQL (tables, relationships, joins)",
          "Introduction to MongoDB and document modeling",
          "CRUD operations from the backend",
          "Basic indexing and query performance"
        ]
      },
      {
        "title": "Authentication & Deployment",
        "summary": "Outcome: Deploy a live, authenticated full-stack application.",
        "topics": [
          "Authentication strategies: sessions vs JWT",
          "Password hashing and basic security practices",
          "Git branching workflow and pull requests",
          "Deploying frontend and backend (e.g. Vercel, Render)"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "Outcome: A complete, deployed, presentable full-stack application for your portfolio.",
        "topics": [
          "Plan a complete application (scope, data model, user flows)",
          "Build frontend, backend, and database layer end-to-end",
          "Trainer code review and feedback",
          "Present the finished project"
        ]
      }
    ],
    "projects": [
      {
        "title": "E-commerce frontend with product listing and cart",
        "problem": "E-commerce frontend with product listing and cart",
        "tools": [
          "VS Code",
          "Git & GitHub",
          "React",
          "Node.js",
          "Express",
          "MongoDB",
          "PostgreSQL",
          "Postman"
        ],
        "outcome": "E-commerce frontend with product listing and cart"
      },
      {
        "title": "REST API backend with authentication and a connected database",
        "problem": "REST API backend with authentication and a connected database",
        "tools": [
          "VS Code",
          "Git & GitHub",
          "React",
          "Node.js",
          "Express",
          "MongoDB",
          "PostgreSQL",
          "Postman"
        ],
        "outcome": "REST API backend with authentication and a connected database"
      },
      {
        "title": "Full-stack capstone application of your choice, deployed live",
        "problem": "Full-stack capstone application of your choice, deployed live",
        "tools": [
          "VS Code",
          "Git & GitHub",
          "React",
          "Node.js",
          "Express",
          "MongoDB",
          "PostgreSQL",
          "Postman"
        ],
        "outcome": "Full-stack capstone application of your choice, deployed live"
      }
    ],
    "careerRoles": [
      "Full Stack Developer",
      "Frontend Developer",
      "Web Application Developer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Full Stack Web Development?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Full Stack Web Development?",
        "a": "Capstone work includes E-commerce frontend, REST API backend with authentication, full-stack capstone application."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "business-management-and-analytics",
    "schoolSlug": "management",
    "title": "Business Management and Analytics",
    "summary": "Use management frameworks and analytics to turn operating data into decisions.",
    "outcome": "Build a sales performance dashboard, a business problem case study, and a capstone recommendation report.",
    "tools": [
      "Excel",
      "SQL",
      "Power BI"
    ],
    "modules": [
      {
        "title": "Business fundamentals",
        "summary": "strategy basics, business models, KPIs",
        "topics": [
          "strategy basics",
          "business models",
          "KPIs"
        ]
      },
      {
        "title": "Excel for analytics",
        "summary": "formulas, pivot tables, data cleaning",
        "topics": [
          "formulas",
          "pivot tables",
          "data cleaning"
        ]
      },
      {
        "title": "SQL fundamentals",
        "summary": "querying business data, joins, aggregates",
        "topics": [
          "querying business data",
          "joins",
          "aggregates"
        ]
      },
      {
        "title": "Statistics for business",
        "summary": "descriptive stats, hypothesis testing",
        "topics": [
          "descriptive stats",
          "hypothesis testing"
        ]
      },
      {
        "title": "Data visualization",
        "summary": "Power BI dashboards, storytelling with data",
        "topics": [
          "Power BI dashboards",
          "storytelling with data"
        ]
      },
      {
        "title": "Forecasting basics",
        "summary": "trend analysis, simple forecasting models",
        "topics": [
          "trend analysis",
          "simple forecasting models"
        ]
      },
      {
        "title": "Capstone",
        "summary": "analyze a business problem and present recommendations",
        "topics": [
          "analyze a business problem and present recommendations"
        ]
      }
    ],
    "projects": [
      {
        "title": "Sales performance dashboard",
        "problem": "Sales performance dashboard",
        "tools": [
          "Excel",
          "SQL",
          "Power BI"
        ],
        "outcome": "Sales performance dashboard"
      },
      {
        "title": "business problem case study",
        "problem": "business problem case study",
        "tools": [
          "Excel",
          "SQL",
          "Power BI"
        ],
        "outcome": "business problem case study"
      },
      {
        "title": "capstone recommendation report",
        "problem": "capstone recommendation report",
        "tools": [
          "Excel",
          "SQL",
          "Power BI"
        ],
        "outcome": "capstone recommendation report"
      }
    ],
    "careerRoles": [
      "Business Analyst",
      "Management Trainee",
      "Operations Analyst",
      "Strategy Associate"
    ],
    "heroImage": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Business Management and Analytics?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Business Management and Analytics?",
        "a": "Capstone work includes Sales performance dashboard, business problem case study, capstone recommendation report."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "digital-marketing-and-artificial-intelligence",
    "schoolSlug": "management",
    "title": "Digital Marketing and Artificial Intelligence",
    "summary": "Plan campaigns, read performance data, and use AI tools with review habits.",
    "outcome": "Deliver an SEO audit, a social media content calendar, and a capstone campaign plan.",
    "tools": [
      "Google Ads",
      "Meta Ads Manager",
      "Google Analytics",
      "an AI writing tool"
    ],
    "modules": [
      {
        "title": "Digital marketing fundamentals",
        "summary": "channels, audience, funnels",
        "topics": [
          "channels",
          "audience",
          "funnels"
        ]
      },
      {
        "title": "SEO",
        "summary": "on-page, off-page, technical SEO, keyword research",
        "topics": [
          "on-page",
          "off-page",
          "technical SEO",
          "keyword research"
        ]
      },
      {
        "title": "Social media marketing",
        "summary": "platform strategy, content calendars",
        "topics": [
          "platform strategy",
          "content calendars"
        ]
      },
      {
        "title": "Paid advertising",
        "summary": "Google Ads and Meta Ads basics",
        "topics": [
          "Google Ads and Meta Ads basics"
        ]
      },
      {
        "title": "Email marketing & automation",
        "summary": "Email marketing & automation",
        "topics": [
          "Email marketing & automation"
        ]
      },
      {
        "title": "AI tools for marketing",
        "summary": "AI-assisted content creation, campaign optimization",
        "topics": [
          "AI-assisted content creation",
          "campaign optimization"
        ]
      },
      {
        "title": "Marketing analytics",
        "summary": "campaign performance tracking, basic reporting",
        "topics": [
          "campaign performance tracking",
          "basic reporting"
        ]
      },
      {
        "title": "Capstone",
        "summary": "plan and present a digital marketing campaign",
        "topics": [
          "plan and present a digital marketing campaign"
        ]
      }
    ],
    "projects": [
      {
        "title": "SEO audit",
        "problem": "SEO audit",
        "tools": [
          "Google Ads",
          "Meta Ads Manager",
          "Google Analytics",
          "an AI writing tool"
        ],
        "outcome": "SEO audit"
      },
      {
        "title": "social media content calendar",
        "problem": "social media content calendar",
        "tools": [
          "Google Ads",
          "Meta Ads Manager",
          "Google Analytics",
          "an AI writing tool"
        ],
        "outcome": "social media content calendar"
      },
      {
        "title": "capstone campaign plan",
        "problem": "capstone campaign plan",
        "tools": [
          "Google Ads",
          "Meta Ads Manager",
          "Google Analytics",
          "an AI writing tool"
        ],
        "outcome": "capstone campaign plan"
      }
    ],
    "careerRoles": [
      "Digital Marketing Executive",
      "Performance Marketing Associate",
      "SEO Analyst",
      "Content Strategist"
    ],
    "heroImage": "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Digital Marketing and Artificial Intelligence?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Digital Marketing and Artificial Intelligence?",
        "a": "Capstone work includes SEO audit, social media content calendar, capstone campaign plan."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "business-analytics-and-artificial-intelligence",
    "schoolSlug": "management",
    "title": "Business Analytics and Artificial Intelligence",
    "summary": "Use SQL, dashboards, and AI assists to support operating decisions.",
    "outcome": "Complete a sales/retention case study, build a dashboard, and deliver a capstone analytics report.",
    "tools": [
      "Excel",
      "SQL",
      "Python (pandas)",
      "Power BI"
    ],
    "modules": [
      {
        "title": "Business analytics fundamentals",
        "summary": "problem framing, analytics lifecycle",
        "topics": [
          "problem framing",
          "analytics lifecycle"
        ]
      },
      {
        "title": "Excel & SQL for analytics",
        "summary": "Excel & SQL for analytics",
        "topics": [
          "Excel & SQL for analytics"
        ]
      },
      {
        "title": "Statistics and data interpretation",
        "summary": "Statistics and data interpretation",
        "topics": [
          "Statistics and data interpretation"
        ]
      },
      {
        "title": "Python basics for data analysis",
        "summary": "pandas fundamentals",
        "topics": [
          "pandas fundamentals"
        ]
      },
      {
        "title": "Data visualization",
        "summary": "Power BI/Tableau",
        "topics": [
          "Power BI/Tableau"
        ]
      },
      {
        "title": "AI-assisted analytics",
        "summary": "using AI tools for faster insight generation",
        "topics": [
          "using AI tools for faster insight generation"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a full business analytics case study",
        "topics": [
          "a full business analytics case study"
        ]
      }
    ],
    "projects": [
      {
        "title": "Sales/retention case study",
        "problem": "Sales/retention case study",
        "tools": [
          "Excel",
          "SQL",
          "Python (pandas)",
          "Power BI"
        ],
        "outcome": "Sales/retention case study"
      },
      {
        "title": "dashboard build",
        "problem": "dashboard build",
        "tools": [
          "Excel",
          "SQL",
          "Python (pandas)",
          "Power BI"
        ],
        "outcome": "dashboard build"
      },
      {
        "title": "capstone analytics report",
        "problem": "capstone analytics report",
        "tools": [
          "Excel",
          "SQL",
          "Python (pandas)",
          "Power BI"
        ],
        "outcome": "capstone analytics report"
      }
    ],
    "careerRoles": [
      "Business Analyst",
      "BI Analyst",
      "Operations Analyst",
      "Reporting Analyst"
    ],
    "heroImage": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Business Analytics and Artificial Intelligence?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Business Analytics and Artificial Intelligence?",
        "a": "Capstone work includes Sales/retention case study, dashboard build, capstone analytics report."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "marketing-analytics-and-ai",
    "schoolSlug": "management",
    "title": "Marketing Analytics and AI",
    "summary": "Measure campaigns, attribution, and customer response with analytics and AI assists.",
    "outcome": "Produce a campaign performance report, a customer segmentation exercise, and a capstone analysis.",
    "tools": [
      "Google Analytics",
      "Excel",
      "Power BI",
      "an AI analytics tool"
    ],
    "modules": [
      {
        "title": "Marketing metrics & KPIs fundamentals",
        "summary": "Marketing metrics & KPIs fundamentals",
        "topics": [
          "Marketing metrics & KPIs fundamentals"
        ]
      },
      {
        "title": "Data collection",
        "summary": "Google Analytics, UTM tracking",
        "topics": [
          "Google Analytics",
          "UTM tracking"
        ]
      },
      {
        "title": "Customer segmentation basics",
        "summary": "Customer segmentation basics",
        "topics": [
          "Customer segmentation basics"
        ]
      },
      {
        "title": "Campaign performance analysis",
        "summary": "Campaign performance analysis",
        "topics": [
          "Campaign performance analysis"
        ]
      },
      {
        "title": "Predictive basics",
        "summary": "simple forecasting for marketing",
        "topics": [
          "simple forecasting for marketing"
        ]
      },
      {
        "title": "AI tools for marketing analytics",
        "summary": "automated reporting, insight generation",
        "topics": [
          "automated reporting",
          "insight generation"
        ]
      },
      {
        "title": "Capstone",
        "summary": "analyze a marketing dataset and present findings",
        "topics": [
          "analyze a marketing dataset and present findings"
        ]
      }
    ],
    "projects": [
      {
        "title": "Campaign performance report",
        "problem": "Campaign performance report",
        "tools": [
          "Google Analytics",
          "Excel",
          "Power BI",
          "an AI analytics tool"
        ],
        "outcome": "Campaign performance report"
      },
      {
        "title": "customer segmentation exercise",
        "problem": "customer segmentation exercise",
        "tools": [
          "Google Analytics",
          "Excel",
          "Power BI",
          "an AI analytics tool"
        ],
        "outcome": "customer segmentation exercise"
      },
      {
        "title": "capstone analysis",
        "problem": "capstone analysis",
        "tools": [
          "Google Analytics",
          "Excel",
          "Power BI",
          "an AI analytics tool"
        ],
        "outcome": "capstone analysis"
      }
    ],
    "careerRoles": [
      "Marketing Analyst",
      "Growth Analyst",
      "CRM Analyst",
      "Performance Analyst"
    ],
    "heroImage": "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Marketing Analytics and AI?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Marketing Analytics and AI?",
        "a": "Capstone work includes Campaign performance report, customer segmentation exercise, capstone analysis."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "sports-management-and-analytics",
    "schoolSlug": "management",
    "title": "Sports Management and Analytics",
    "summary": "Combine sports operations, fan engagement, and performance data for club and event roles.",
    "outcome": "Deliver a sponsorship proposal, an event plan, and a capstone sports case study.",
    "tools": [
      "Excel",
      "Power BI"
    ],
    "modules": [
      {
        "title": "Sports industry fundamentals",
        "summary": "business of sports, stakeholders",
        "topics": [
          "business of sports",
          "stakeholders"
        ]
      },
      {
        "title": "Sports marketing & sponsorship basics",
        "summary": "Sports marketing & sponsorship basics",
        "topics": [
          "Sports marketing & sponsorship basics"
        ]
      },
      {
        "title": "Event management fundamentals",
        "summary": "Event management fundamentals",
        "topics": [
          "Event management fundamentals"
        ]
      },
      {
        "title": "Sports data & performance analytics basics",
        "summary": "Sports data & performance analytics basics",
        "topics": [
          "Sports data & performance analytics basics"
        ]
      },
      {
        "title": "Data visualization for sports analytics",
        "summary": "Data visualization for sports analytics",
        "topics": [
          "Data visualization for sports analytics"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a sports business or analytics case study",
        "topics": [
          "a sports business or analytics case study"
        ]
      }
    ],
    "projects": [
      {
        "title": "Sponsorship proposal",
        "problem": "Sponsorship proposal",
        "tools": [
          "Excel",
          "Power BI"
        ],
        "outcome": "Sponsorship proposal"
      },
      {
        "title": "event plan",
        "problem": "event plan",
        "tools": [
          "Excel",
          "Power BI"
        ],
        "outcome": "event plan"
      },
      {
        "title": "capstone case study",
        "problem": "capstone case study",
        "tools": [
          "Excel",
          "Power BI"
        ],
        "outcome": "capstone case study"
      }
    ],
    "careerRoles": [
      "Sports Analyst",
      "Sports Operations Executive",
      "Event Coordinator",
      "Fan Engagement Associate"
    ],
    "heroImage": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Sports Management and Analytics?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Sports Management and Analytics?",
        "a": "Capstone work includes Sponsorship proposal, event plan, capstone case study."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "product-management-and-analytics",
    "schoolSlug": "management",
    "title": "Product Management and Analytics",
    "summary": "Frame product problems, read metrics, and write clear delivery plans.",
    "outcome": "Write a product requirements doc, build a metrics dashboard, and deliver a capstone product roadmap.",
    "tools": [
      "Excel",
      "SQL",
      "a product analytics tool (e.g. Mixpanel/Google Analytics basics)"
    ],
    "modules": [
      {
        "title": "Product management fundamentals",
        "summary": "lifecycle, roadmaps",
        "topics": [
          "lifecycle",
          "roadmaps"
        ]
      },
      {
        "title": "User research & requirements gathering",
        "summary": "User research & requirements gathering",
        "topics": [
          "User research & requirements gathering"
        ]
      },
      {
        "title": "Product metrics & KPIs",
        "summary": "Product metrics & KPIs",
        "topics": [
          "Product metrics & KPIs"
        ]
      },
      {
        "title": "Data analysis for product decisions",
        "summary": "Excel/SQL basics",
        "topics": [
          "Excel/SQL basics"
        ]
      },
      {
        "title": "A/B testing fundamentals",
        "summary": "A/B testing fundamentals",
        "topics": [
          "A/B testing fundamentals"
        ]
      },
      {
        "title": "Product analytics dashboards",
        "summary": "Product analytics dashboards",
        "topics": [
          "Product analytics dashboards"
        ]
      },
      {
        "title": "Capstone",
        "summary": "build a product roadmap backed by data",
        "topics": [
          "build a product roadmap backed by data"
        ]
      }
    ],
    "projects": [
      {
        "title": "Product requirements doc",
        "problem": "Product requirements doc",
        "tools": [
          "Excel",
          "SQL",
          "a product analytics tool (e.g. Mixpanel/Google Analytics basics)"
        ],
        "outcome": "Product requirements doc"
      },
      {
        "title": "metrics dashboard",
        "problem": "metrics dashboard",
        "tools": [
          "Excel",
          "SQL",
          "a product analytics tool (e.g. Mixpanel/Google Analytics basics)"
        ],
        "outcome": "metrics dashboard"
      },
      {
        "title": "capstone roadmap",
        "problem": "capstone roadmap",
        "tools": [
          "Excel",
          "SQL",
          "a product analytics tool (e.g. Mixpanel/Google Analytics basics)"
        ],
        "outcome": "capstone roadmap"
      }
    ],
    "careerRoles": [
      "Associate Product Manager",
      "Product Analyst",
      "Business Analyst"
    ],
    "heroImage": "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Product Management and Analytics?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Product Management and Analytics?",
        "a": "Capstone work includes Product requirements doc, metrics dashboard, capstone roadmap."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "international-business-and-economics",
    "schoolSlug": "management",
    "title": "International Business and Economics",
    "summary": "Read trade, markets, and cross-border operations with an economics lens.",
    "outcome": "Write a country or market brief with risks, costs, and a recommended entry path.",
    "tools": [
      "Excel",
      "business case research methods"
    ],
    "modules": [
      {
        "title": "International trade fundamentals",
        "summary": "International trade fundamentals",
        "topics": [
          "International trade fundamentals"
        ]
      },
      {
        "title": "Global market entry strategies",
        "summary": "Global market entry strategies",
        "topics": [
          "Global market entry strategies"
        ]
      },
      {
        "title": "International economics basics",
        "summary": "exchange rates, trade policy",
        "topics": [
          "exchange rates",
          "trade policy"
        ]
      },
      {
        "title": "Cross-cultural business communication",
        "summary": "Cross-cultural business communication",
        "topics": [
          "Cross-cultural business communication"
        ]
      },
      {
        "title": "Global business case studies",
        "summary": "Global business case studies",
        "topics": [
          "Global business case studies"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a market-entry strategy proposal",
        "topics": [
          "a market-entry strategy proposal"
        ]
      }
    ],
    "projects": [
      {
        "title": "Market-entry analysis",
        "problem": "Market-entry analysis",
        "tools": [
          "Excel",
          "business case research methods"
        ],
        "outcome": "Market-entry analysis"
      },
      {
        "title": "trade case study",
        "problem": "trade case study",
        "tools": [
          "Excel",
          "business case research methods"
        ],
        "outcome": "trade case study"
      },
      {
        "title": "capstone strategy proposal",
        "problem": "capstone strategy proposal",
        "tools": [
          "Excel",
          "business case research methods"
        ],
        "outcome": "capstone strategy proposal"
      }
    ],
    "careerRoles": [
      "International Business Associate",
      "Trade Analyst",
      "Export Executive",
      "Market Research Associate"
    ],
    "heroImage": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join International Business and Economics?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in International Business and Economics?",
        "a": "Capstone work includes Market-entry analysis, trade case study, capstone strategy proposal."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "investment-banking-and-financial-analytics",
    "schoolSlug": "finance",
    "title": "Investment Banking and Financial Analytics",
    "summary": "Learn deal support, valuation, and financial analysis used in banking and corporate finance teams.",
    "outcome": "Build a 3-statement model, complete a DCF valuation, and deliver a capstone company analysis.",
    "tools": [
      "Excel",
      "financial databases (public filings/annual reports)"
    ],
    "modules": [
      {
        "title": "Investment banking fundamentals",
        "summary": "roles, deal types, IPOs, M&A",
        "topics": [
          "roles",
          "deal types",
          "IPOs",
          "M&A"
        ]
      },
      {
        "title": "Financial statement analysis",
        "summary": "reading and interpreting the 3 statements",
        "topics": [
          "reading and interpreting the 3 statements"
        ]
      },
      {
        "title": "Valuation basics",
        "summary": "DCF, comparable company analysis, precedent transactions",
        "topics": [
          "DCF",
          "comparable company analysis",
          "precedent transactions"
        ]
      },
      {
        "title": "Excel for finance",
        "summary": "financial modeling fundamentals",
        "topics": [
          "financial modeling fundamentals"
        ]
      },
      {
        "title": "M&A & deal structuring basics",
        "summary": "M&A & deal structuring basics",
        "topics": [
          "M&A & deal structuring basics"
        ]
      },
      {
        "title": "Capital raising",
        "summary": "equity and debt instruments",
        "topics": [
          "equity and debt instruments"
        ]
      },
      {
        "title": "Capstone",
        "summary": "build a basic valuation model for a sample company",
        "topics": [
          "build a basic valuation model for a sample company"
        ]
      }
    ],
    "projects": [
      {
        "title": "3-statement model",
        "problem": "3-statement model",
        "tools": [
          "Excel",
          "financial databases (public filings/annual reports)"
        ],
        "outcome": "3-statement model"
      },
      {
        "title": "DCF valuation",
        "problem": "DCF valuation",
        "tools": [
          "Excel",
          "financial databases (public filings/annual reports)"
        ],
        "outcome": "DCF valuation"
      },
      {
        "title": "capstone company analysis",
        "problem": "capstone company analysis",
        "tools": [
          "Excel",
          "financial databases (public filings/annual reports)"
        ],
        "outcome": "capstone company analysis"
      }
    ],
    "careerRoles": [
      "Investment Banking Analyst",
      "Financial Analyst",
      "Valuation Associate",
      "Corporate Finance Executive"
    ],
    "heroImage": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Investment Banking and Financial Analytics?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Investment Banking and Financial Analytics?",
        "a": "Capstone work includes 3-statement model, DCF valuation, capstone company analysis."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "equity-research-and-valuation-analytics",
    "schoolSlug": "finance",
    "title": "Equity Research and Valuation Analytics",
    "summary": "Read companies, build forecasts, and write research notes with a clear recommendation.",
    "outcome": "Produce a comparable company analysis, a DCF model, and a capstone equity research report.",
    "tools": [
      "Excel",
      "public company filings"
    ],
    "modules": [
      {
        "title": "Equity research fundamentals",
        "summary": "the analyst's role, research reports",
        "topics": [
          "the analyst's role",
          "research reports"
        ]
      },
      {
        "title": "Financial statement analysis for equity research",
        "summary": "Financial statement analysis for equity research",
        "topics": [
          "Financial statement analysis for equity research"
        ]
      },
      {
        "title": "Valuation methods",
        "summary": "DCF, relative valuation (P/E, EV/EBITDA)",
        "topics": [
          "DCF",
          "relative valuation (P/E, EV/EBITDA)"
        ]
      },
      {
        "title": "Industry & company analysis",
        "summary": "competitive positioning",
        "topics": [
          "competitive positioning"
        ]
      },
      {
        "title": "Building financial models in Excel",
        "summary": "Building financial models in Excel",
        "topics": [
          "Building financial models in Excel"
        ]
      },
      {
        "title": "Writing a research report",
        "summary": "structure, recommendation, risks",
        "topics": [
          "structure",
          "recommendation",
          "risks"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a full equity research report on a chosen company",
        "topics": [
          "a full equity research report on a chosen company"
        ]
      }
    ],
    "projects": [
      {
        "title": "Comparable company analysis",
        "problem": "Comparable company analysis",
        "tools": [
          "Excel",
          "public company filings"
        ],
        "outcome": "Comparable company analysis"
      },
      {
        "title": "DCF model",
        "problem": "DCF model",
        "tools": [
          "Excel",
          "public company filings"
        ],
        "outcome": "DCF model"
      },
      {
        "title": "capstone equity research report",
        "problem": "capstone equity research report",
        "tools": [
          "Excel",
          "public company filings"
        ],
        "outcome": "capstone equity research report"
      }
    ],
    "careerRoles": [
      "Equity Research Associate",
      "Research Analyst",
      "Valuation Analyst"
    ],
    "heroImage": "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Equity Research and Valuation Analytics?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Equity Research and Valuation Analytics?",
        "a": "Capstone work includes Comparable company analysis, DCF model, capstone equity research report."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "financial-modeling-and-business-analytics",
    "schoolSlug": "finance",
    "title": "Financial Modeling and Business Analytics",
    "summary": "Build decision models that connect operating drivers to cash, valuation, and scenarios.",
    "outcome": "Build a 3-statement model, complete a sensitivity analysis, and deliver a capstone financial model.",
    "tools": [
      "Excel",
      "Power BI"
    ],
    "modules": [
      {
        "title": "Excel fundamentals for financial modeling",
        "summary": "Excel fundamentals for financial modeling",
        "topics": [
          "Excel fundamentals for financial modeling"
        ]
      },
      {
        "title": "Financial statement modeling",
        "summary": "3-statement integration",
        "topics": [
          "3-statement integration"
        ]
      },
      {
        "title": "Forecasting techniques",
        "summary": "revenue, cost, and cash flow projections",
        "topics": [
          "revenue, cost, and cash flow projections"
        ]
      },
      {
        "title": "Valuation modeling",
        "summary": "DCF basics",
        "topics": [
          "DCF basics"
        ]
      },
      {
        "title": "Scenario & sensitivity analysis",
        "summary": "Scenario & sensitivity analysis",
        "topics": [
          "Scenario & sensitivity analysis"
        ]
      },
      {
        "title": "Data visualization for financial reporting",
        "summary": "Power BI/dashboards",
        "topics": [
          "Power BI/dashboards"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a complete financial model with scenarios",
        "topics": [
          "a complete financial model with scenarios"
        ]
      }
    ],
    "projects": [
      {
        "title": "3-statement model",
        "problem": "3-statement model",
        "tools": [
          "Excel",
          "Power BI"
        ],
        "outcome": "3-statement model"
      },
      {
        "title": "sensitivity analysis",
        "problem": "sensitivity analysis",
        "tools": [
          "Excel",
          "Power BI"
        ],
        "outcome": "sensitivity analysis"
      },
      {
        "title": "capstone financial model",
        "problem": "capstone financial model",
        "tools": [
          "Excel",
          "Power BI"
        ],
        "outcome": "capstone financial model"
      }
    ],
    "careerRoles": [
      "Financial Analyst",
      "FP&A Associate",
      "Business Analyst",
      "Modelling Analyst"
    ],
    "heroImage": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Financial Modeling and Business Analytics?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Financial Modeling and Business Analytics?",
        "a": "Capstone work includes 3-statement model, sensitivity analysis, capstone financial model."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "chartered-financial-analyst-cfa",
    "schoolSlug": "finance",
    "title": "Chartered Financial Analyst (CFA) Preparation",
    "summary": "Exam-oriented preparation covering ethics, quantitative methods, and core investment topics.",
    "outcome": "Complete topic labs and a mock review plan for CFA-style questions.",
    "tools": [
      "CFA curriculum maps",
      "Excel",
      "Calculator workflow"
    ],
    "modules": [
      {
        "title": "Ethics and professional standards",
        "topics": [
          "Code of ethics and professional conduct",
          "Professional standards and case application",
          "Case practice"
        ]
      },
      {
        "title": "Quantitative methods",
        "topics": [
          "Holding-period and annualised returns",
          "Descriptive statistics for finance",
          "Hypothesis tests"
        ]
      },
      {
        "title": "Economics",
        "topics": [
          "Microeconomics for investment decisions",
          "Macroeconomics and market cycles",
          "Foreign exchange markets and risk"
        ]
      },
      {
        "title": "Financial reporting",
        "topics": [
          "Financial statement reading",
          "Data quality checks",
          "Analysis prompts and checks"
        ]
      },
      {
        "title": "Corporate issuers and equity",
        "topics": [
          "Risk governance and accountability",
          "Valuation intro"
        ]
      },
      {
        "title": "Fixed income and derivatives",
        "topics": [
          "Bonds",
          "Yields",
          "Payoffs"
        ]
      },
      {
        "title": "Portfolio and alternatives",
        "topics": [
          "Portfolio risk and diversification",
          "Allocation",
          "Alts overview"
        ]
      },
      {
        "title": "Exam practice",
        "topics": [
          "Mocks",
          "Weak-area plan",
          "Mentor review and critique"
        ]
      }
    ],
    "projects": [
      {
        "title": "Ethics Case File",
        "problem": "Apply standards to realistic workplace situations.",
        "tools": [
          "Case notes"
        ],
        "outcome": "A written case pack."
      },
      {
        "title": "Equity Valuation Lab",
        "problem": "Value a sample issuer with two methods.",
        "tools": [
          "Excel"
        ],
        "outcome": "A valuation worksheet."
      },
      {
        "title": "Mock Review Plan",
        "problem": "Turn weak topics into a weekly study schedule.",
        "tools": [
          "Tracker"
        ],
        "outcome": "A revision plan."
      }
    ],
    "careerRoles": [
      "Investment Analyst",
      "Research Associate",
      "Portfolio Support Analyst"
    ],
    "heroImage": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Chartered Financial Analyst (CFA) Preparation?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Chartered Financial Analyst (CFA) Preparation?",
        "a": "Capstone work includes an Ethics Case File applying professional standards to realistic workplace situations, an Equity Valuation Lab valuing a sample issuer with two methods, and a Mock Review Plan turning weak topics into a weekly study schedule."
      },
      {
        "q": "Does NexCraft Academy issue the official credential?",
        "a": "No. NexCraft Academy provides exam-oriented training. CFA Institute awards the CFA charter after its own exams and requirements."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "financial-risk-manager-frm",
    "schoolSlug": "finance",
    "title": "Financial Risk Manager (FRM) Preparation",
    "summary": "Exam-oriented preparation in market, credit, operational, and liquidity risk.",
    "outcome": "Complete risk labs and a mock review plan for FRM-style questions.",
    "tools": [
      "Excel",
      "risk calculation templates"
    ],
    "modules": [
      {
        "title": "Foundations of risk management",
        "summary": "types of financial risk",
        "topics": [
          "types of financial risk"
        ]
      },
      {
        "title": "Quantitative methods for risk",
        "summary": "probability, statistics for risk modeling",
        "topics": [
          "probability",
          "statistics for risk modeling"
        ]
      },
      {
        "title": "Market risk",
        "summary": "VaR concepts, measurement basics",
        "topics": [
          "VaR concepts",
          "measurement basics"
        ]
      },
      {
        "title": "Credit risk fundamentals",
        "summary": "Credit risk fundamentals",
        "topics": [
          "Credit risk fundamentals"
        ]
      },
      {
        "title": "Operational risk & risk governance",
        "summary": "Operational risk & risk governance",
        "topics": [
          "Operational risk & risk governance"
        ]
      },
      {
        "title": "Case practice",
        "summary": "applying risk frameworks to scenarios",
        "topics": [
          "applying risk frameworks to scenarios"
        ]
      },
      {
        "title": "Exam practice",
        "summary": "FRM-style question practice",
        "topics": [
          "FRM-style question practice"
        ]
      }
    ],
    "projects": [
      {
        "title": "Risk assessment case study",
        "problem": "Risk assessment case study",
        "tools": [
          "Excel",
          "risk calculation templates"
        ],
        "outcome": "Risk assessment case study"
      },
      {
        "title": "VaR calculation exercise",
        "problem": "VaR calculation exercise",
        "tools": [
          "Excel",
          "risk calculation templates"
        ],
        "outcome": "VaR calculation exercise"
      },
      {
        "title": "exam-practice review",
        "problem": "exam-practice review",
        "tools": [
          "Excel",
          "risk calculation templates"
        ],
        "outcome": "exam-practice review"
      }
    ],
    "careerRoles": [
      "Risk Analyst",
      "Credit Analyst",
      "Market Risk Associate"
    ],
    "heroImage": "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Financial Risk Manager (FRM) Preparation?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "Does NexCraft Academy issue the official credential?",
        "a": "No. NexCraft Academy provides exam-oriented training. GARP awards the FRM credential after its own exams and requirements."
      },
      {
        "q": "What will I build in Financial Risk Manager (FRM) Preparation?",
        "a": "Capstone work includes Risk assessment case study, VaR calculation exercise, exam-practice review."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "certified-public-accountant-us-cpa",
    "schoolSlug": "finance",
    "title": "Certified Public Accountant (US CPA) Preparation",
    "summary": "Exam-oriented preparation in audit, financial accounting, regulation, and business topics.",
    "outcome": "Complete accounting labs and a CPA-style practice plan.",
    "tools": [
      "Excel",
      "accounting practice problem sets"
    ],
    "modules": [
      {
        "title": "Financial accounting & reporting foundations",
        "summary": "Financial accounting & reporting foundations",
        "topics": [
          "Financial accounting & reporting foundations"
        ]
      },
      {
        "title": "Auditing & attestation basics",
        "summary": "Auditing & attestation basics",
        "topics": [
          "Auditing & attestation basics"
        ]
      },
      {
        "title": "Regulation",
        "summary": "business law and tax fundamentals",
        "topics": [
          "business law and tax fundamentals"
        ]
      },
      {
        "title": "Business environment & concepts",
        "summary": "Business environment & concepts",
        "topics": [
          "Business environment & concepts"
        ]
      },
      {
        "title": "Case practice",
        "summary": "applying accounting standards to scenarios",
        "topics": [
          "applying accounting standards to scenarios"
        ]
      },
      {
        "title": "Exam practice",
        "summary": "CPA-style question practice",
        "topics": [
          "CPA-style question practice"
        ]
      }
    ],
    "projects": [
      {
        "title": "Financial statement case study",
        "problem": "Financial statement case study",
        "tools": [
          "Excel",
          "accounting practice problem sets"
        ],
        "outcome": "Financial statement case study"
      },
      {
        "title": "practice exam review",
        "problem": "practice exam review",
        "tools": [
          "Excel",
          "accounting practice problem sets"
        ],
        "outcome": "practice exam review"
      }
    ],
    "careerRoles": [
      "Audit Associate",
      "Accounting Analyst",
      "Financial Reporting Associate"
    ],
    "heroImage": "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Certified Public Accountant (US CPA) Preparation?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "Does NexCraft Academy issue the official credential?",
        "a": "No. NexCraft Academy provides exam-oriented training. US state boards and NASBA administer CPA licensure."
      },
      {
        "q": "What will I build in Certified Public Accountant (US CPA) Preparation?",
        "a": "Capstone work includes Financial statement case study, practice exam review."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "certified-management-accountant-cma",
    "schoolSlug": "finance",
    "title": "Certified Management Accountant (CMA) Preparation",
    "summary": "Exam-oriented preparation in management accounting, planning, performance, and decision analysis.",
    "outcome": "Complete costing labs and a CMA-style practice plan.",
    "tools": [
      "Excel",
      "management accounting practice sets"
    ],
    "modules": [
      {
        "title": "Financial planning & analysis fundamentals",
        "summary": "Financial planning & analysis fundamentals",
        "topics": [
          "Financial planning & analysis fundamentals"
        ]
      },
      {
        "title": "Cost management basics",
        "summary": "Cost management basics",
        "topics": [
          "Cost management basics"
        ]
      },
      {
        "title": "Internal controls & risk management",
        "summary": "Internal controls & risk management",
        "topics": [
          "Internal controls & risk management"
        ]
      },
      {
        "title": "Decision analysis",
        "summary": "cost-volume-profit, budgeting",
        "topics": [
          "cost-volume-profit",
          "budgeting"
        ]
      },
      {
        "title": "Case practice",
        "summary": "management accounting scenarios",
        "topics": [
          "management accounting scenarios"
        ]
      },
      {
        "title": "Exam practice",
        "summary": "CMA-style question practice",
        "topics": [
          "CMA-style question practice"
        ]
      }
    ],
    "projects": [
      {
        "title": "Budgeting case study",
        "problem": "Budgeting case study",
        "tools": [
          "Excel",
          "management accounting practice sets"
        ],
        "outcome": "Budgeting case study"
      },
      {
        "title": "decision-analysis exercise",
        "problem": "decision-analysis exercise",
        "tools": [
          "Excel",
          "management accounting practice sets"
        ],
        "outcome": "decision-analysis exercise"
      },
      {
        "title": "practice exam review",
        "problem": "practice exam review",
        "tools": [
          "Excel",
          "management accounting practice sets"
        ],
        "outcome": "practice exam review"
      }
    ],
    "careerRoles": [
      "Management Accountant",
      "Cost Analyst",
      "FP&A Associate"
    ],
    "heroImage": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Certified Management Accountant (CMA) Preparation?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "Does NexCraft Academy issue the official credential?",
        "a": "No. NexCraft Academy provides exam-oriented training. IMA awards the CMA credential after its own exams and requirements."
      },
      {
        "q": "What will I build in Certified Management Accountant (CMA) Preparation?",
        "a": "Capstone work includes Budgeting case study, decision-analysis exercise, practice exam review."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "integrated-2d-3d-animation-and-vfx",
    "schoolSlug": "animation-design",
    "title": "Integrated 2D 3D Animation and VFX",
    "summary": "Build 2D animated shorts, model and rig 3D characters, and produce an integrated capstone animated sequence.",
    "outcome": "Deliver a short integrated sequence with 2D, 3D, and VFX shots.",
    "tools": [
      "Blender",
      "Maya",
      "After Effects",
      "Photoshop"
    ],
    "modules": [
      {
        "title": "2D animation fundamentals",
        "summary": "principles of animation, timing, storyboarding",
        "topics": [
          "principles of animation",
          "timing",
          "storyboarding"
        ]
      },
      {
        "title": "3D modeling basics",
        "summary": "Blender/Maya, polygon modeling",
        "topics": [
          "Blender/Maya",
          "polygon modeling"
        ]
      },
      {
        "title": "Rigging & character setup basics",
        "summary": "Rigging & character setup basics",
        "topics": [
          "Rigging & character setup basics"
        ]
      },
      {
        "title": "3D animation",
        "summary": "keyframing, motion principles in 3D",
        "topics": [
          "keyframing",
          "motion principles in 3D"
        ]
      },
      {
        "title": "Lighting & texturing fundamentals",
        "summary": "Lighting & texturing fundamentals",
        "topics": [
          "Lighting & texturing fundamentals"
        ]
      },
      {
        "title": "VFX & compositing basics",
        "summary": "After Effects",
        "topics": [
          "After Effects"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a short animated sequence combining 2D and 3D elements",
        "topics": [
          "a short animated sequence combining 2D and 3D elements"
        ]
      }
    ],
    "projects": [
      {
        "title": "2D animated short",
        "problem": "2D animated short",
        "tools": [
          "Blender",
          "Maya",
          "After Effects",
          "Photoshop"
        ],
        "outcome": "2D animated short"
      },
      {
        "title": "3D character model & rig",
        "problem": "3D character model & rig",
        "tools": [
          "Blender",
          "Maya",
          "After Effects",
          "Photoshop"
        ],
        "outcome": "3D character model & rig"
      },
      {
        "title": "capstone animated sequence",
        "problem": "capstone animated sequence",
        "tools": [
          "Blender",
          "Maya",
          "After Effects",
          "Photoshop"
        ],
        "outcome": "capstone animated sequence"
      }
    ],
    "careerRoles": [
      "Animator",
      "VFX Artist",
      "Motion Designer",
      "Storyboard Artist"
    ],
    "heroImage": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Integrated 2D 3D Animation and VFX?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Integrated 2D 3D Animation and VFX?",
        "a": "Capstone work includes 2D animated short, 3D character model & rig, capstone animated sequence."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "graphic-design-video-editing-and-2d-animation",
    "schoolSlug": "animation-design",
    "title": "Graphic Design, Video Editing and 2D Animation",
    "summary": "Build visual systems, edit video, and animate simple 2D sequences for brand work.",
    "outcome": "Ship a brand kit, a short edit, and a 2D sting.",
    "tools": [
      "Photoshop",
      "Illustrator",
      "Premiere Pro",
      "After Effects"
    ],
    "modules": [
      {
        "title": "Graphic design fundamentals",
        "summary": "typography, layout, color theory",
        "topics": [
          "typography",
          "layout",
          "color theory"
        ]
      },
      {
        "title": "Adobe Photoshop & Illustrator basics",
        "summary": "Adobe Photoshop & Illustrator basics",
        "topics": [
          "Adobe Photoshop & Illustrator basics"
        ]
      },
      {
        "title": "Video editing fundamentals",
        "summary": "Premiere Pro",
        "topics": [
          "Premiere Pro"
        ]
      },
      {
        "title": "2D animation basics",
        "summary": "principles and simple motion graphics",
        "topics": [
          "principles and simple motion graphics"
        ]
      },
      {
        "title": "Motion graphics",
        "summary": "After Effects fundamentals",
        "topics": [
          "After Effects fundamentals"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a short promotional video with motion graphics",
        "topics": [
          "a short promotional video with motion graphics"
        ]
      }
    ],
    "projects": [
      {
        "title": "Brand design pack",
        "problem": "Brand design pack",
        "tools": [
          "Photoshop",
          "Illustrator",
          "Premiere Pro",
          "After Effects"
        ],
        "outcome": "Brand design pack"
      },
      {
        "title": "edited short video",
        "problem": "edited short video",
        "tools": [
          "Photoshop",
          "Illustrator",
          "Premiere Pro",
          "After Effects"
        ],
        "outcome": "edited short video"
      },
      {
        "title": "capstone motion graphics piece",
        "problem": "capstone motion graphics piece",
        "tools": [
          "Photoshop",
          "Illustrator",
          "Premiere Pro",
          "After Effects"
        ],
        "outcome": "capstone motion graphics piece"
      }
    ],
    "careerRoles": [
      "Graphic Designer",
      "Video Editor",
      "Motion Designer",
      "Content Designer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Graphic Design, Video Editing and 2D Animation?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Graphic Design, Video Editing and 2D Animation?",
        "a": "Capstone work includes Brand design pack, edited short video, capstone motion graphics piece."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "3d-animation-and-vfx",
    "schoolSlug": "animation-design",
    "title": "3D Animation and VFX",
    "summary": "Model, animate, light, and composite 3D shots for film and product work.",
    "outcome": "Complete a short 3D sequence with lighting and a VFX composite.",
    "tools": [
      "Maya",
      "Blender",
      "ZBrush basics",
      "After Effects or Nuke"
    ],
    "modules": [
      {
        "title": "3D modeling fundamentals",
        "summary": "Maya/Blender",
        "topics": [
          "Maya/Blender"
        ]
      },
      {
        "title": "Texturing & shading basics",
        "summary": "Texturing & shading basics",
        "topics": [
          "Texturing & shading basics"
        ]
      },
      {
        "title": "Rigging fundamentals",
        "summary": "Rigging fundamentals",
        "topics": [
          "Rigging fundamentals"
        ]
      },
      {
        "title": "3D animation principles",
        "summary": "keyframing, motion paths",
        "topics": [
          "keyframing",
          "motion paths"
        ]
      },
      {
        "title": "Lighting & rendering basics",
        "summary": "Lighting & rendering basics",
        "topics": [
          "Lighting & rendering basics"
        ]
      },
      {
        "title": "VFX & compositing",
        "summary": "Nuke or After Effects fundamentals",
        "topics": [
          "Nuke or After Effects fundamentals"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a fully rendered 3D animated shot with VFX",
        "topics": [
          "a fully rendered 3D animated shot with VFX"
        ]
      }
    ],
    "projects": [
      {
        "title": "3D modeled & textured asset",
        "problem": "3D modeled & textured asset",
        "tools": [
          "Maya",
          "Blender",
          "ZBrush basics",
          "After Effects or Nuke"
        ],
        "outcome": "3D modeled & textured asset"
      },
      {
        "title": "rigged character animation",
        "problem": "rigged character animation",
        "tools": [
          "Maya",
          "Blender",
          "ZBrush basics",
          "After Effects or Nuke"
        ],
        "outcome": "rigged character animation"
      },
      {
        "title": "capstone VFX shot",
        "problem": "capstone VFX shot",
        "tools": [
          "Maya",
          "Blender",
          "ZBrush basics",
          "After Effects or Nuke"
        ],
        "outcome": "capstone VFX shot"
      }
    ],
    "careerRoles": [
      "3D Animator",
      "Lighting Artist",
      "VFX Compositor",
      "Lookdev Artist"
    ],
    "heroImage": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join 3D Animation and VFX?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in 3D Animation and VFX?",
        "a": "Capstone work includes 3D modeled & textured asset, rigged character animation, capstone VFX shot."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "game-design-and-development",
    "schoolSlug": "animation-design",
    "title": "Game Design and Development",
    "summary": "Design playable loops and build a small game with art, logic, and testing.",
    "outcome": "Ship a playable prototype with a design document and a short trailer.",
    "tools": [
      "Unreal Engine or Unity",
      "Blender/Maya",
      "Photoshop"
    ],
    "modules": [
      {
        "title": "Game design fundamentals",
        "summary": "mechanics, level design, game theory",
        "topics": [
          "mechanics",
          "level design",
          "game theory"
        ]
      },
      {
        "title": "3D modeling for games",
        "summary": "basic assets in Blender/Maya",
        "topics": [
          "basic assets in Blender/Maya"
        ]
      },
      {
        "title": "Game engine basics",
        "summary": "Unreal Engine or Unity fundamentals",
        "topics": [
          "Unreal Engine or Unity fundamentals"
        ]
      },
      {
        "title": "Scripting/Blueprints basics for gameplay logic",
        "summary": "Scripting/Blueprints basics for gameplay logic",
        "topics": [
          "Scripting/Blueprints basics for gameplay logic"
        ]
      },
      {
        "title": "Level design & environment building",
        "summary": "Level design & environment building",
        "topics": [
          "Level design & environment building"
        ]
      },
      {
        "title": "Game VFX basics",
        "summary": "particle effects, lighting in-engine",
        "topics": [
          "particle effects",
          "lighting in-engine"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a playable game level or prototype",
        "topics": [
          "a playable game level or prototype"
        ]
      }
    ],
    "projects": [
      {
        "title": "Game asset pack",
        "problem": "Game asset pack",
        "tools": [
          "Unreal Engine or Unity",
          "Blender/Maya",
          "Photoshop"
        ],
        "outcome": "Game asset pack"
      },
      {
        "title": "playable level prototype",
        "problem": "playable level prototype",
        "tools": [
          "Unreal Engine or Unity",
          "Blender/Maya",
          "Photoshop"
        ],
        "outcome": "playable level prototype"
      },
      {
        "title": "capstone game demo",
        "problem": "capstone game demo",
        "tools": [
          "Unreal Engine or Unity",
          "Blender/Maya",
          "Photoshop"
        ],
        "outcome": "capstone game demo"
      }
    ],
    "careerRoles": [
      "Game Designer",
      "Unity Developer",
      "Level Designer",
      "Gameplay Programmer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Game Design and Development?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Game Design and Development?",
        "a": "Capstone work includes Game asset pack, playable level prototype, capstone game demo."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "vfx-film-making-and-motion-graphics",
    "schoolSlug": "animation-design",
    "title": "VFX, Film Making and Motion Graphics",
    "summary": "Shoot, edit, composite, and design motion pieces for film and branded content.",
    "outcome": "Deliver a short film sequence and a motion-graphics package.",
    "tools": [
      "Premiere Pro",
      "DaVinci Resolve",
      "After Effects",
      "Nuke"
    ],
    "modules": [
      {
        "title": "Filmmaking fundamentals",
        "summary": "shot composition, storytelling",
        "topics": [
          "shot composition",
          "storytelling"
        ]
      },
      {
        "title": "Video editing",
        "summary": "Premiere Pro or DaVinci Resolve",
        "topics": [
          "Premiere Pro or DaVinci Resolve"
        ]
      },
      {
        "title": "Color correction & grading basics",
        "summary": "Color correction & grading basics",
        "topics": [
          "Color correction & grading basics"
        ]
      },
      {
        "title": "VFX fundamentals",
        "summary": "compositing in After Effects/Nuke",
        "topics": [
          "compositing in After Effects/Nuke"
        ]
      },
      {
        "title": "Motion graphics",
        "summary": "typography and animated graphics",
        "topics": [
          "typography and animated graphics"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a short film or promotional piece with VFX and motion graphics",
        "topics": [
          "a short film or promotional piece with VFX and motion graphics"
        ]
      }
    ],
    "projects": [
      {
        "title": "Edited short film",
        "problem": "Edited short film",
        "tools": [
          "Premiere Pro",
          "DaVinci Resolve",
          "After Effects",
          "Nuke"
        ],
        "outcome": "Edited short film"
      },
      {
        "title": "VFX composite shot",
        "problem": "VFX composite shot",
        "tools": [
          "Premiere Pro",
          "DaVinci Resolve",
          "After Effects",
          "Nuke"
        ],
        "outcome": "VFX composite shot"
      },
      {
        "title": "capstone motion graphics project",
        "problem": "capstone motion graphics project",
        "tools": [
          "Premiere Pro",
          "DaVinci Resolve",
          "After Effects",
          "Nuke"
        ],
        "outcome": "capstone motion graphics project"
      }
    ],
    "careerRoles": [
      "Video Editor",
      "Motion Graphics Artist",
      "VFX Artist",
      "Assistant Director"
    ],
    "heroImage": "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join VFX, Film Making and Motion Graphics?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in VFX, Film Making and Motion Graphics?",
        "a": "Capstone work includes Edited short film, VFX composite shot, capstone motion graphics project."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "3d-architectural-visualization",
    "schoolSlug": "animation-design",
    "title": "3D Architectural Visualization",
    "summary": "Model spaces, light interiors and exteriors, and present walkthroughs for design teams.",
    "outcome": "Produce stills and a short walkthrough for a sample building.",
    "tools": [
      "SketchUp",
      "3ds Max",
      "V-Ray or Lumion",
      "Photoshop"
    ],
    "modules": [
      {
        "title": "3D modeling for architecture",
        "summary": "SketchUp/3ds Max basics",
        "topics": [
          "SketchUp/3ds Max basics"
        ]
      },
      {
        "title": "Materials & texturing for architectural surfaces",
        "summary": "Materials & texturing for architectural surfaces",
        "topics": [
          "Materials & texturing for architectural surfaces"
        ]
      },
      {
        "title": "Lighting fundamentals for interior/exterior renders",
        "summary": "Lighting fundamentals for interior/exterior renders",
        "topics": [
          "Lighting fundamentals for interior/exterior renders"
        ]
      },
      {
        "title": "Rendering",
        "summary": "V-Ray or Lumion basics",
        "topics": [
          "V-Ray or Lumion basics"
        ]
      },
      {
        "title": "Post-production for renders",
        "summary": "Photoshop touch-ups",
        "topics": [
          "Photoshop touch-ups"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a fully rendered architectural visualization (interior or exterior)",
        "topics": [
          "a fully rendered architectural visualization (interior or exterior)"
        ]
      }
    ],
    "projects": [
      {
        "title": "Interior render",
        "problem": "Interior render",
        "tools": [
          "SketchUp",
          "3ds Max",
          "V-Ray or Lumion",
          "Photoshop"
        ],
        "outcome": "Interior render"
      },
      {
        "title": "exterior render",
        "problem": "exterior render",
        "tools": [
          "SketchUp",
          "3ds Max",
          "V-Ray or Lumion",
          "Photoshop"
        ],
        "outcome": "exterior render"
      },
      {
        "title": "capstone architectural visualization",
        "problem": "capstone architectural visualization",
        "tools": [
          "SketchUp",
          "3ds Max",
          "V-Ray or Lumion",
          "Photoshop"
        ],
        "outcome": "capstone architectural visualization"
      }
    ],
    "careerRoles": [
      "3D Visualiser",
      "Architectural Assistant",
      "Rendering Artist"
    ],
    "heroImage": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join 3D Architectural Visualization?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in 3D Architectural Visualization?",
        "a": "Capstone work includes Interior render, exterior render, capstone architectural visualization."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "fashion-cad-and-analytics",
    "schoolSlug": "animation-design",
    "title": "Fashion CAD and Analytics",
    "summary": "Draft, grade, and visualise garments, then read sales and fit data for collections.",
    "outcome": "Deliver a small collection pack with CAD flats, a tech pack, and a sales snapshot.",
    "tools": [
      "A fashion CAD tool",
      "Photoshop/Illustrator",
      "Excel for basic analytics"
    ],
    "modules": [
      {
        "title": "Fashion design fundamentals",
        "summary": "sketching, trend research",
        "topics": [
          "sketching",
          "trend research"
        ]
      },
      {
        "title": "CAD for fashion",
        "summary": "pattern basics in a fashion CAD tool",
        "topics": [
          "pattern basics in a fashion CAD tool"
        ]
      },
      {
        "title": "Digital textile design basics",
        "summary": "Digital textile design basics",
        "topics": [
          "Digital textile design basics"
        ]
      },
      {
        "title": "Fashion tech pack preparation",
        "summary": "Fashion tech pack preparation",
        "topics": [
          "Fashion tech pack preparation"
        ]
      },
      {
        "title": "Fashion analytics basics",
        "summary": "trend data, sales pattern awareness",
        "topics": [
          "trend data",
          "sales pattern awareness"
        ]
      },
      {
        "title": "Capstone",
        "summary": "a small fashion collection concept with tech packs",
        "topics": [
          "a small fashion collection concept with tech packs"
        ]
      }
    ],
    "projects": [
      {
        "title": "Digital sketch collection",
        "problem": "Digital sketch collection",
        "tools": [
          "A fashion CAD tool",
          "Photoshop/Illustrator",
          "Excel for basic analytics"
        ],
        "outcome": "Digital sketch collection"
      },
      {
        "title": "tech pack set",
        "problem": "tech pack set",
        "tools": [
          "A fashion CAD tool",
          "Photoshop/Illustrator",
          "Excel for basic analytics"
        ],
        "outcome": "tech pack set"
      },
      {
        "title": "capstone collection concept",
        "problem": "capstone collection concept",
        "tools": [
          "A fashion CAD tool",
          "Photoshop/Illustrator",
          "Excel for basic analytics"
        ],
        "outcome": "capstone collection concept"
      }
    ],
    "careerRoles": [
      "Fashion CAD Artist",
      "Technical Designer",
      "Merchandising Analyst"
    ],
    "heroImage": "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Fashion CAD and Analytics?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Fashion CAD and Analytics?",
        "a": "Capstone work includes Digital sketch collection, tech pack set, capstone collection concept."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "advertising-pr-and-corporate-communications",
    "schoolSlug": "media-communications",
    "title": "Advertising, PR and Corporate Communications",
    "summary": "Plan campaigns, write for media, and handle brand communication with measurement.",
    "outcome": "Deliver an ad campaign concept, a press release, and a capstone communications plan.",
    "tools": [
      "Canva or Photoshop",
      "a writing/documentation tool"
    ],
    "modules": [
      {
        "title": "Advertising Fundamentals",
        "summary": "Understand how an ad campaign is planned from brief to concept.",
        "topics": [
          "Campaign strategy basics",
          "Writing a creative brief",
          "Understanding target audiences"
        ]
      },
      {
        "title": "Public Relations Basics",
        "summary": "Write a professional press release.",
        "topics": [
          "Media relations fundamentals",
          "Writing a press release",
          "Building media lists"
        ]
      },
      {
        "title": "Corporate Communications",
        "summary": "Draft internal and external messages for a company scenario.",
        "topics": [
          "Internal communication basics",
          "External stakeholder messaging",
          "Tone and brand voice consistency"
        ]
      },
      {
        "title": "Copywriting for Ads and PR",
        "summary": "Write ad copy and PR copy for the same brand.",
        "topics": [
          "Headlines and taglines",
          "Writing for different channels (print, digital, social)"
        ]
      },
      {
        "title": "Social Media & Digital PR",
        "summary": "Plan a simple social media PR push.",
        "topics": [
          "Social media basics for brand communication",
          "Digital PR and influencer basics"
        ]
      },
      {
        "title": "Crisis Communication Fundamentals",
        "summary": "Draft a sample crisis communication statement.",
        "topics": [
          "Identifying a communication crisis",
          "Basic response frameworks"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A complete campaign plan for your portfolio.",
        "topics": [
          "Build a full campaign plan with ad creative and a press release",
          "Present the plan"
        ]
      }
    ],
    "projects": [
      {
        "title": "Ad campaign concept",
        "problem": "Ad campaign concept",
        "tools": [
          "Canva or Photoshop",
          "a writing/documentation tool"
        ],
        "outcome": "Ad campaign concept"
      },
      {
        "title": "Press release",
        "problem": "Press release",
        "tools": [
          "Canva or Photoshop",
          "a writing/documentation tool"
        ],
        "outcome": "Press release"
      },
      {
        "title": "Capstone communications plan",
        "problem": "Capstone communications plan",
        "tools": [
          "Canva or Photoshop",
          "a writing/documentation tool"
        ],
        "outcome": "Capstone communications plan"
      }
    ],
    "careerRoles": [
      "Account Executive",
      "PR Executive",
      "Corporate Communications Associate",
      "Content Strategist"
    ],
    "heroImage": "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Advertising, PR and Corporate Communications?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Advertising, PR and Corporate Communications?",
        "a": "Capstone work includes Ad campaign concept, Press release, Capstone communications plan."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "journalism",
    "schoolSlug": "media-communications",
    "title": "Journalism",
    "summary": "Report, write, and package news across print, digital, and short video.",
    "outcome": "Deliver a news report, a feature article, and a capstone article package.",
    "tools": [
      "A writing/CMS tool",
      "basic photo/video equipment for mobile journalism"
    ],
    "modules": [
      {
        "title": "Introduction to Journalism",
        "summary": "Identify and explain news value in a story idea.",
        "topics": [
          "News values and what makes something newsworthy",
          "Journalism ethics basics"
        ]
      },
      {
        "title": "Reporting & Interviewing Basics",
        "summary": "Conduct and write up a basic interview.",
        "topics": [
          "Research and fact-finding",
          "Interview techniques and question framing"
        ]
      },
      {
        "title": "Writing for Print and Digital",
        "summary": "Write a news report and a feature article.",
        "topics": [
          "News writing structure (inverted pyramid)",
          "Feature writing basics"
        ]
      },
      {
        "title": "Editing Fundamentals",
        "summary": "Edit a raw draft into a publishable piece.",
        "topics": [
          "Copy editing basics",
          "Headline writing"
        ]
      },
      {
        "title": "Digital & Mobile Journalism",
        "summary": "Produce a simple digital news piece with supporting media.",
        "topics": [
          "Writing for online platforms",
          "Basic mobile photo/video for reporting"
        ]
      },
      {
        "title": "Media Law & Ethics Basics",
        "summary": "Explain key legal and ethical boundaries in reporting.",
        "topics": [
          "Defamation basics, source protection, ethical reporting"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A portfolio-ready article package.",
        "topics": [
          "Produce a published-style news and feature article package",
          "Present the work"
        ]
      }
    ],
    "projects": [
      {
        "title": "News report",
        "problem": "News report",
        "tools": [
          "A writing/CMS tool",
          "basic photo/video equipment for mobile journalism"
        ],
        "outcome": "News report"
      },
      {
        "title": "Feature article",
        "problem": "Feature article",
        "tools": [
          "A writing/CMS tool",
          "basic photo/video equipment for mobile journalism"
        ],
        "outcome": "Feature article"
      },
      {
        "title": "Capstone article package",
        "problem": "Capstone article package",
        "tools": [
          "A writing/CMS tool",
          "basic photo/video equipment for mobile journalism"
        ],
        "outcome": "Capstone article package"
      }
    ],
    "careerRoles": [
      "Reporter",
      "Content Journalist",
      "News Producer",
      "Copy Editor"
    ],
    "heroImage": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Journalism?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Journalism?",
        "a": "Capstone work includes News report, Feature article, Capstone article package."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "event-management",
    "schoolSlug": "media-communications",
    "title": "Event Management",
    "summary": "Plan, produce, and evaluate events from brief to post-event report.",
    "outcome": "Deliver an event proposal, a sponsorship deck, and a capstone event plan.",
    "tools": [
      "Excel/budget templates",
      "a scheduling tool"
    ],
    "modules": [
      {
        "title": "Event Planning Fundamentals",
        "summary": "Draft a basic event brief with budget.",
        "topics": [
          "Types of events and setting objectives",
          "Budgeting basics"
        ]
      },
      {
        "title": "Vendor & Logistics Management",
        "summary": "Build a logistics and vendor plan for an event.",
        "topics": [
          "Vendor selection and coordination",
          "Logistics and timeline planning"
        ]
      },
      {
        "title": "Sponsorship & Marketing for Events",
        "summary": "Draft a sponsorship pitch.",
        "topics": [
          "Sponsorship proposal basics",
          "Promoting an event"
        ]
      },
      {
        "title": "On-Ground Event Execution",
        "summary": "Create a run-of-show document for an event day.",
        "topics": [
          "Day-of-event coordination basics",
          "Problem-solving on-site"
        ]
      },
      {
        "title": "Digital Promotion for Events",
        "summary": "Plan a simple digital promotion calendar for an event.",
        "topics": [
          "Social media and basic digital promotion for events"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A complete event plan for your portfolio.",
        "topics": [
          "Build a full event plan from concept through an execution checklist",
          "Present the plan"
        ]
      }
    ],
    "projects": [
      {
        "title": "Event proposal",
        "problem": "Event proposal",
        "tools": [
          "Excel/budget templates",
          "a scheduling tool"
        ],
        "outcome": "Event proposal"
      },
      {
        "title": "Sponsorship deck",
        "problem": "Sponsorship deck",
        "tools": [
          "Excel/budget templates",
          "a scheduling tool"
        ],
        "outcome": "Sponsorship deck"
      },
      {
        "title": "Capstone event plan",
        "problem": "Capstone event plan",
        "tools": [
          "Excel/budget templates",
          "a scheduling tool"
        ],
        "outcome": "Capstone event plan"
      }
    ],
    "careerRoles": [
      "Event Executive",
      "Event Coordinator",
      "Conference Producer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Event Management?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Event Management?",
        "a": "Capstone work includes Event proposal, Sponsorship deck, Capstone event plan."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "photography",
    "schoolSlug": "media-communications",
    "title": "Photography",
    "summary": "Control camera, light, and composition, then edit and present a photo series.",
    "outcome": "Deliver a portrait shoot, an event coverage shoot, and a capstone portfolio.",
    "tools": [
      "A DSLR/mirrorless camera or smartphone",
      "Lightroom",
      "Photoshop"
    ],
    "modules": [
      {
        "title": "Camera Fundamentals",
        "summary": "Shoot confidently in manual mode.",
        "topics": [
          "Exposure triangle: aperture, shutter speed, ISO",
          "Camera settings and modes"
        ]
      },
      {
        "title": "Composition & Lighting Basics",
        "summary": "Compose and light a well-balanced photograph.",
        "topics": [
          "Composition rules and framing",
          "Natural and artificial lighting basics"
        ]
      },
      {
        "title": "Portrait & Event Photography",
        "summary": "Shoot a portrait session and basic event coverage.",
        "topics": [
          "Posing and directing subjects",
          "Covering live events"
        ]
      },
      {
        "title": "Photo Editing",
        "summary": "Edit a shoot into a polished final set.",
        "topics": [
          "Lightroom basics: exposure, color correction",
          "Photoshop basics: retouching fundamentals"
        ]
      },
      {
        "title": "Building a Photography Portfolio",
        "summary": "Assemble a themed portfolio.",
        "topics": [
          "Selecting and sequencing your best work",
          "Presenting a portfolio"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A complete portfolio for client or job use.",
        "topics": [
          "Produce a themed photo portfolio",
          "Present the work"
        ]
      }
    ],
    "projects": [
      {
        "title": "Portrait shoot",
        "problem": "Portrait shoot",
        "tools": [
          "A DSLR/mirrorless camera or smartphone",
          "Lightroom",
          "Photoshop"
        ],
        "outcome": "Portrait shoot"
      },
      {
        "title": "Event coverage shoot",
        "problem": "Event coverage shoot",
        "tools": [
          "A DSLR/mirrorless camera or smartphone",
          "Lightroom",
          "Photoshop"
        ],
        "outcome": "Event coverage shoot"
      },
      {
        "title": "Capstone portfolio",
        "problem": "Capstone portfolio",
        "tools": [
          "A DSLR/mirrorless camera or smartphone",
          "Lightroom",
          "Photoshop"
        ],
        "outcome": "Capstone portfolio"
      }
    ],
    "careerRoles": [
      "Photographer",
      "Photo Editor",
      "Content Photographer"
    ],
    "heroImage": "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Photography?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Photography?",
        "a": "Capstone work includes Portrait shoot, Event coverage shoot, Capstone portfolio."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "english-communication-and-public-speaking",
    "schoolSlug": "media-communications",
    "title": "English Communication and Public Speaking",
    "summary": "Build workplace English, presentations, and confident speaking for interviews and meetings.",
    "outcome": "Deliver group discussion practice, a presentation exercise, and a capstone recorded talk or interview.",
    "tools": [
      "Practice recordings",
      "presentation software"
    ],
    "modules": [
      {
        "title": "Grammar & Sentence Structure",
        "summary": "Write and speak with fewer grammatical errors.",
        "topics": [
          "Core grammar fundamentals",
          "Common errors and corrections"
        ]
      },
      {
        "title": "Vocabulary Building & Everyday Communication",
        "summary": "Use a wider working vocabulary confidently.",
        "topics": [
          "Practical vocabulary for daily and professional use"
        ]
      },
      {
        "title": "Public Speaking Basics",
        "summary": "Deliver a short structured talk.",
        "topics": [
          "Structuring a talk",
          "Managing nerves and body language"
        ]
      },
      {
        "title": "Presentation Skills",
        "summary": "Deliver a presentation with supporting slides.",
        "topics": [
          "Structuring and delivering a presentation",
          "Using visual aids effectively"
        ]
      },
      {
        "title": "Interview Communication Skills",
        "summary": "Handle a mock interview confidently.",
        "topics": [
          "Common interview questions and structured answers",
          "Body language and tone in interviews"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A recorded sample for self-assessment and practice.",
        "topics": [
          "Deliver a recorded presentation or mock interview"
        ]
      }
    ],
    "projects": [
      {
        "title": "Group discussion practice",
        "problem": "Group discussion practice",
        "tools": [
          "Practice recordings",
          "presentation software"
        ],
        "outcome": "Group discussion practice"
      },
      {
        "title": "Presentation exercise",
        "problem": "Presentation exercise",
        "tools": [
          "Practice recordings",
          "presentation software"
        ],
        "outcome": "Presentation exercise"
      },
      {
        "title": "Capstone recorded talk or interview",
        "problem": "Capstone recorded talk or interview",
        "tools": [
          "Practice recordings",
          "presentation software"
        ],
        "outcome": "Capstone recorded talk or interview"
      }
    ],
    "careerRoles": [
      "Communication Associate",
      "Client Support Executive",
      "Training Coordinator"
    ],
    "heroImage": "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join English Communication and Public Speaking?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in English Communication and Public Speaking?",
        "a": "Capstone work includes Group discussion practice, Presentation exercise, Capstone recorded talk or interview."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "foreign-languages-french-spanish-japanese",
    "schoolSlug": "media-communications",
    "title": "Foreign Languages: French, Spanish and Japanese",
    "summary": "Build beginner-to-intermediate speaking, listening, and workplace phrases in French, Spanish, or Japanese.",
    "outcome": "Deliver a vocabulary portfolio, a conversation practice recording, and a capstone conversation assessment.",
    "tools": [
      "Language workbooks",
      "audio/video practice material"
    ],
    "modules": [
      {
        "title": "Alphabet/Script & Pronunciation",
        "summary": "Read and pronounce basic words correctly.",
        "topics": [
          "Basic script or alphabet (as applicable per language)",
          "Pronunciation fundamentals"
        ]
      },
      {
        "title": "Everyday Vocabulary & Greetings",
        "summary": "Hold a basic greeting exchange.",
        "topics": [
          "Common greetings and everyday words"
        ]
      },
      {
        "title": "Basic Grammar & Sentence Construction",
        "summary": "Form simple correct sentences.",
        "topics": [
          "Sentence structure fundamentals for the chosen language"
        ]
      },
      {
        "title": "Conversational Practice",
        "summary": "Handle a basic everyday conversation.",
        "topics": [
          "Common everyday situations (shopping, directions, introductions)"
        ]
      },
      {
        "title": "Reading & Listening Practice",
        "summary": "Understand basic written and spoken content.",
        "topics": [
          "Simple reading passages and listening exercises"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "Demonstrate basic conversational ability.",
        "topics": [
          "Complete a basic conversation assessment"
        ]
      }
    ],
    "projects": [
      {
        "title": "Vocabulary portfolio",
        "problem": "Vocabulary portfolio",
        "tools": [
          "Language workbooks",
          "audio/video practice material"
        ],
        "outcome": "Vocabulary portfolio"
      },
      {
        "title": "Conversation practice recording",
        "problem": "Conversation practice recording",
        "tools": [
          "Language workbooks",
          "audio/video practice material"
        ],
        "outcome": "Conversation practice recording"
      },
      {
        "title": "Capstone conversation assessment",
        "problem": "Capstone conversation assessment",
        "tools": [
          "Language workbooks",
          "audio/video practice material"
        ],
        "outcome": "Capstone conversation assessment"
      }
    ],
    "careerRoles": [
      "Language Associate",
      "Customer Support Executive",
      "Travel Desk Executive"
    ],
    "heroImage": "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Foreign Languages: French, Spanish and Japanese?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Foreign Languages: French, Spanish and Japanese?",
        "a": "Capstone work includes Vocabulary portfolio, Conversation practice recording, Capstone conversation assessment."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "us-uk-accent-training",
    "schoolSlug": "media-communications",
    "title": "US and UK Accent Training",
    "summary": "Improve clarity, rhythm, and workplace pronunciation for US and UK English settings.",
    "outcome": "Deliver pronunciation drills, conversation practice, and a capstone recorded before/after sample.",
    "tools": [
      "Audio recording practice",
      "pronunciation reference material"
    ],
    "modules": [
      {
        "title": "Phonetics Basics",
        "summary": "Recognize key phonetic differences between accents.",
        "topics": [
          "Sounds specific to US and UK accents",
          "Identifying your current accent patterns"
        ]
      },
      {
        "title": "Stress & Intonation Patterns",
        "summary": "Apply correct stress and intonation in speech.",
        "topics": [
          "Word and sentence stress",
          "Intonation patterns in US/UK English"
        ]
      },
      {
        "title": "Common Pronunciation Correction",
        "summary": "Reduce specific pronunciation errors.",
        "topics": [
          "Targeted correction of frequent pronunciation issues"
        ]
      },
      {
        "title": "Conversational Fluency Practice",
        "summary": "Speak more fluently in everyday conversation.",
        "topics": [
          "Practicing natural conversational flow"
        ]
      },
      {
        "title": "Listening & Mimicry Exercises",
        "summary": "Improve accent accuracy through guided mimicry.",
        "topics": [
          "Listening to native speech and mimicry practice"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A clear, comparable record of accent improvement.",
        "topics": [
          "Record a before/after speech sample"
        ]
      }
    ],
    "projects": [
      {
        "title": "Pronunciation drills",
        "problem": "Pronunciation drills",
        "tools": [
          "Audio recording practice",
          "pronunciation reference material"
        ],
        "outcome": "Pronunciation drills"
      },
      {
        "title": "Conversation practice",
        "problem": "Conversation practice",
        "tools": [
          "Audio recording practice",
          "pronunciation reference material"
        ],
        "outcome": "Conversation practice"
      },
      {
        "title": "Capstone recorded before/after sample",
        "problem": "Capstone recorded before/after sample",
        "tools": [
          "Audio recording practice",
          "pronunciation reference material"
        ],
        "outcome": "Capstone recorded before/after sample"
      }
    ],
    "careerRoles": [
      "Voice Process Associate",
      "Customer Support Executive",
      "International Sales Associate"
    ],
    "heroImage": "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join US and UK Accent Training?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in US and UK Accent Training?",
        "a": "Capstone work includes Pronunciation drills, Conversation practice, Capstone recorded before/after sample."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "data-science-for-business-decision-making",
    "schoolSlug": "corporate-training",
    "title": "Data Science for Business Decision Making",
    "summary": "Help managers read models, dashboards, and experiments without becoming full-time data scientists.",
    "outcome": "Deliver a data interpretation exercise and a capstone decision case.",
    "tools": [
      "Excel",
      "Power BI"
    ],
    "modules": [
      {
        "title": "Data Literacy Fundamentals for Managers",
        "summary": "Read and question a data report confidently.",
        "topics": [
          "Understanding data types and basic terminology",
          "Reading reports and dashboards critically"
        ]
      },
      {
        "title": "Excel & Basic SQL for Business Data",
        "summary": "Pull and organize basic business data.",
        "topics": [
          "Excel fundamentals for business data",
          "Simple SQL queries for business questions"
        ]
      },
      {
        "title": "Interpreting Statistics & Dashboards",
        "summary": "Interpret a business dashboard correctly.",
        "topics": [
          "Basic statistics for decision-making",
          "Reading dashboards accurately"
        ]
      },
      {
        "title": "Data-Driven Decision Frameworks",
        "summary": "Apply a decision framework to a business scenario.",
        "topics": [
          "Frameworks for turning data into decisions"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A data-driven business recommendation for your portfolio.",
        "topics": [
          "Analyze a business case using data",
          "Present a data-backed recommendation"
        ]
      }
    ],
    "projects": [
      {
        "title": "Data interpretation exercise",
        "problem": "Data interpretation exercise",
        "tools": [
          "Excel",
          "Power BI"
        ],
        "outcome": "Data interpretation exercise"
      },
      {
        "title": "Capstone decision case",
        "problem": "Capstone decision case",
        "tools": [
          "Excel",
          "Power BI"
        ],
        "outcome": "Capstone decision case"
      }
    ],
    "careerRoles": [
      "Business Manager",
      "Analytics Lead",
      "Operations Manager"
    ],
    "heroImage": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Data Science for Business Decision Making?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Data Science for Business Decision Making?",
        "a": "Capstone work includes Data interpretation exercise, Capstone decision case."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "mastering-data-visualization",
    "schoolSlug": "corporate-training",
    "title": "Mastering Data Visualization",
    "summary": "Design clear charts and dashboards that help teams act, not just look at data.",
    "outcome": "Deliver a chart redesign exercise and a capstone business dashboard.",
    "tools": [
      "Power BI or Tableau",
      "Excel"
    ],
    "modules": [
      {
        "title": "Data Visualization Principles",
        "summary": "Select appropriate chart types for different data.",
        "topics": [
          "Choosing the right chart for the data",
          "Common visualization mistakes to avoid"
        ]
      },
      {
        "title": "Power BI / Tableau Fundamentals",
        "summary": "Build basic visualizations in Power BI or Tableau.",
        "topics": [
          "Building charts and visuals",
          "Connecting and preparing data sources"
        ]
      },
      {
        "title": "Dashboard Design Basics",
        "summary": "Build a functional interactive dashboard.",
        "topics": [
          "Layout and dashboard design principles",
          "Interactivity basics (filters, slicers)"
        ]
      },
      {
        "title": "Storytelling with Data",
        "summary": "Present a dashboard as a clear data story.",
        "topics": [
          "Structuring a data narrative",
          "Presenting findings clearly"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A portfolio-ready business dashboard.",
        "topics": [
          "Build a complete business dashboard",
          "Present the dashboard and its insights"
        ]
      }
    ],
    "projects": [
      {
        "title": "Chart redesign exercise",
        "problem": "Chart redesign exercise",
        "tools": [
          "Power BI or Tableau",
          "Excel"
        ],
        "outcome": "Chart redesign exercise"
      },
      {
        "title": "Capstone business dashboard",
        "problem": "Capstone business dashboard",
        "tools": [
          "Power BI or Tableau",
          "Excel"
        ],
        "outcome": "Capstone business dashboard"
      }
    ],
    "careerRoles": [
      "BI Analyst",
      "Reporting Analyst",
      "Operations Analyst"
    ],
    "heroImage": "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Mastering Data Visualization?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Mastering Data Visualization?",
        "a": "Capstone work includes Chart redesign exercise, Capstone business dashboard."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": true,
    "duration": "4–10 Months",
    "slug": "generative-ai-for-enterprises",
    "schoolSlug": "corporate-training",
    "title": "Generative AI for Enterprises",
    "summary": "Help teams use generative AI safely on documents, analysis, and internal workflows.",
    "outcome": "Deliver a prompt library exercise and a capstone AI-assisted workflow.",
    "tools": [
      "An LLM-based assistant tool",
      "your own API access where needed"
    ],
    "modules": [
      {
        "title": "GenAI Fundamentals for Business Teams",
        "summary": "Identify where GenAI fits a business workflow.",
        "topics": [
          "What generative AI can and can't do for business tasks",
          "Common enterprise use cases"
        ]
      },
      {
        "title": "Prompt Engineering for Workplace Tasks",
        "summary": "Write effective prompts for common office tasks.",
        "topics": [
          "Structured prompting for business writing and analysis"
        ]
      },
      {
        "title": "AI Tools for Productivity",
        "summary": "Use AI tools to speed up a real work task.",
        "topics": [
          "Using AI for document drafting, summarization, and research"
        ]
      },
      {
        "title": "Responsible AI Use Basics",
        "summary": "Use AI tools responsibly in a workplace setting.",
        "topics": [
          "Data privacy considerations",
          "Checking AI outputs for accuracy"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A working AI-assisted workflow for your team.",
        "topics": [
          "Build an AI-assisted workflow for a real task",
          "Present the workflow and its results"
        ]
      }
    ],
    "projects": [
      {
        "title": "Prompt library exercise",
        "problem": "Prompt library exercise",
        "tools": [
          "An LLM-based assistant tool",
          "your own API access where needed"
        ],
        "outcome": "Prompt library exercise"
      },
      {
        "title": "Capstone AI-assisted workflow",
        "problem": "Capstone AI-assisted workflow",
        "tools": [
          "An LLM-based assistant tool",
          "your own API access where needed"
        ],
        "outcome": "Capstone AI-assisted workflow"
      }
    ],
    "careerRoles": [
      "Team Lead",
      "AI-enabled Analyst",
      "Operations Manager"
    ],
    "heroImage": "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Generative AI for Enterprises?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Generative AI for Enterprises?",
        "a": "Capstone work includes Prompt library exercise, Capstone AI-assisted workflow."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "cyber-security-for-enterprises",
    "schoolSlug": "corporate-training",
    "title": "Cyber Security for Enterprises",
    "summary": "Train staff and team leads on identity, phishing, data handling, and incident reporting.",
    "outcome": "Deliver a phishing-recognition exercise and a capstone security awareness plan.",
    "tools": [
      "Security awareness practice material"
    ],
    "modules": [
      {
        "title": "Cybersecurity Awareness Fundamentals",
        "summary": "Recognize common everyday security risks.",
        "topics": [
          "Common threats employees face",
          "Why security awareness matters"
        ]
      },
      {
        "title": "Phishing & Social Engineering Recognition",
        "summary": "Spot and correctly respond to a phishing attempt.",
        "topics": [
          "Identifying phishing emails and social engineering attempts"
        ]
      },
      {
        "title": "Password & Access Hygiene Basics",
        "summary": "Apply good password and access hygiene.",
        "topics": [
          "Strong password practices",
          "Access control basics"
        ]
      },
      {
        "title": "Incident Reporting Basics",
        "summary": "Report a security incident correctly.",
        "topics": [
          "What to do when something looks suspicious",
          "Basic incident reporting process"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A practical security awareness plan.",
        "topics": [
          "Build a security awareness plan for a workplace",
          "Present the plan"
        ]
      }
    ],
    "projects": [
      {
        "title": "Phishing-recognition exercise",
        "problem": "Phishing-recognition exercise",
        "tools": [
          "Security awareness practice material"
        ],
        "outcome": "Phishing-recognition exercise"
      },
      {
        "title": "Capstone security awareness plan",
        "problem": "Capstone security awareness plan",
        "tools": [
          "Security awareness practice material"
        ],
        "outcome": "Capstone security awareness plan"
      }
    ],
    "careerRoles": [
      "Team Lead",
      "IT Coordinator",
      "Risk Associate"
    ],
    "heroImage": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Cyber Security for Enterprises?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Cyber Security for Enterprises?",
        "a": "Capstone work includes Phishing-recognition exercise, Capstone security awareness plan."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "financial-modeling-and-valuation-fundamentals",
    "schoolSlug": "corporate-training",
    "title": "Financial Modeling and Valuation Fundamentals",
    "summary": "Give finance and business teams a shared modelling and valuation language.",
    "outcome": "Deliver a financial statement exercise and a capstone basic financial model.",
    "tools": [
      "Excel"
    ],
    "modules": [
      {
        "title": "Excel Fundamentals for Finance",
        "summary": "Build basic financial calculations confidently in Excel.",
        "topics": [
          "Core Excel functions used in financial modeling"
        ]
      },
      {
        "title": "Financial Statement Basics",
        "summary": "Interpret a company's basic financial statements.",
        "topics": [
          "Reading the three financial statements"
        ]
      },
      {
        "title": "Simple Valuation Concepts",
        "summary": "Build a basic valuation estimate.",
        "topics": [
          "DCF basics",
          "Simple comparable valuation"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A simple financial model for your portfolio.",
        "topics": [
          "Build a basic financial model for a sample company",
          "Present the model"
        ]
      }
    ],
    "projects": [
      {
        "title": "Financial statement exercise",
        "problem": "Financial statement exercise",
        "tools": [
          "Excel"
        ],
        "outcome": "Financial statement exercise"
      },
      {
        "title": "Capstone basic financial model",
        "problem": "Capstone basic financial model",
        "tools": [
          "Excel"
        ],
        "outcome": "Capstone basic financial model"
      }
    ],
    "careerRoles": [
      "Finance Manager",
      "FP&A Analyst",
      "Business Controller"
    ],
    "heroImage": "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Financial Modeling and Valuation Fundamentals?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Financial Modeling and Valuation Fundamentals?",
        "a": "Capstone work includes Financial statement exercise, Capstone basic financial model."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "strategic-project-management",
    "schoolSlug": "corporate-training",
    "title": "Strategic Project Management",
    "summary": "Plan, run, and close projects with scope, risk, stakeholders, and delivery cadence.",
    "outcome": "Deliver a project charter exercise and a capstone project plan.",
    "tools": [
      "Excel/Gantt chart tools",
      "a project tracking tool"
    ],
    "modules": [
      {
        "title": "Project Management Fundamentals",
        "summary": "Define the scope and plan for a basic project.",
        "topics": [
          "Scope, schedule, and budget basics",
          "Project lifecycle overview"
        ]
      },
      {
        "title": "Agile & Waterfall Basics",
        "summary": "Choose and explain an appropriate project approach.",
        "topics": [
          "Core principles of Agile and Waterfall approaches",
          "When to use each"
        ]
      },
      {
        "title": "Risk Management Basics",
        "summary": "Build a basic risk register.",
        "topics": [
          "Identifying and planning for project risks"
        ]
      },
      {
        "title": "Stakeholder Communication",
        "summary": "Draft a stakeholder communication plan.",
        "topics": [
          "Managing stakeholder expectations and updates"
        ]
      },
      {
        "title": "Capstone Project",
        "summary": "A complete project plan for your portfolio.",
        "topics": [
          "Build a project plan for a real scenario",
          "Present the plan"
        ]
      }
    ],
    "projects": [
      {
        "title": "Project charter exercise",
        "problem": "Project charter exercise",
        "tools": [
          "Excel/Gantt chart tools",
          "a project tracking tool"
        ],
        "outcome": "Project charter exercise"
      },
      {
        "title": "Capstone project plan",
        "problem": "Capstone project plan",
        "tools": [
          "Excel/Gantt chart tools",
          "a project tracking tool"
        ],
        "outcome": "Capstone project plan"
      }
    ],
    "careerRoles": [
      "Project Coordinator",
      "Project Manager",
      "PMO Analyst"
    ],
    "heroImage": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Strategic Project Management?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Strategic Project Management?",
        "a": "Capstone work includes Project charter exercise, Capstone project plan."
      }
    ]
  },
  {
    "modes": [
      "Online",
      "Offline (Chennai)",
      "Hybrid"
    ],
    "learningPaths": [
      "certification",
      "diploma",
      "advanced"
    ],
    "rating": "4.9",
    "featured": false,
    "duration": "4–10 Months",
    "slug": "customized-corporate-training",
    "schoolSlug": "corporate-training",
    "title": "Customized Corporate Training",
    "summary": "This course has no fixed syllabus. NexCraft runs a needs assessment with your team, agrees a tailored module plan based on your goals, delivers the training, and closes with a feedback review.",
    "outcome": "This course has no fixed syllabus. NexCraft runs a needs assessment with your team, agrees a tailored module plan based on your goals, delivers the training, and closes with a feedback review.",
    "tools": [],
    "modules": [],
    "projects": [],
    "keyHighlights": [
      { "icon": "Users", "title": "Needs assessment first", "description": "NexCraft works with your team to agree the module plan before training begins." },
      { "icon": "MonitorPlay", "title": "Live delivery", "description": "Sessions run online or at our Chennai centre, weekday or weekend." },
      { "icon": "MessageCircle", "title": "Mentor-led sessions", "description": "A practitioner leads each session and answers questions in real time." },
      { "icon": "ClipboardCheck", "title": "Feedback review", "description": "A structured review closes the engagement and confirms learning outcomes." },
      { "icon": "Award", "title": "Verified credential", "description": "Issued on request after the training is delivered and reviewed." }
    ],
    "pathCards": [
      { "id": "certification", "name": "Module Block", "duration": "Duration confirmed with your counsellor", "popular": false, "outcome": "Tailored to your team", "points": ["Needs assessment and module plan", "Live sessions with a practitioner", "Feedback review at close", "Credential on request"] },
      { "id": "diploma", "name": "Extended Programme", "duration": "Duration confirmed with your counsellor", "popular": true, "outcome": "Deeper skills for your team", "points": ["Multiple module blocks", "Ongoing mentor support", "Progress checks between blocks", "Credential on request"] },
      { "id": "advanced", "name": "Full Partnership", "duration": "Duration confirmed with your counsellor", "popular": false, "outcome": "Long-term team capability", "points": ["Scheduled across quarters", "Dedicated practitioner", "Leadership and team tracks", "Credential on request"] }
    ],
    "careerRoles": [
      "L&D Partner",
      "Team Lead",
      "Department Sponsor"
    ],
    "heroImage": "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
    "faqs": [
      {
        "q": "Who can join Customized Corporate Training?",
        "a": "Learners from college, career-switch, and working-professional backgrounds can join. A short counsellor call confirms the right starting point."
      },
      {
        "q": "Are classes online or offline?",
        "a": "Online, Offline (Chennai), and Hybrid batches are available. Weekday and weekend options are shared during counselling."
      },
      {
        "q": "How is the certificate issued?",
        "a": "A verified project-based credential is issued after labs, mentor review, and capstone submission. Employers can ask NexCraft Academy to confirm completion."
      },
      {
        "q": "Do you guarantee placement?",
        "a": "No. Career support includes resume review, mock interviews, portfolio feedback, and referrals. Hiring decisions stay with employers."
      },
      {
        "q": "What will I build in Customized Corporate Training?",
        "a": "This course has no fixed syllabus. NexCraft runs a needs assessment with your team, agrees a tailored module plan based on your goals, delivers the training, and closes with a feedback review."
      }
    ]
  },
  // DRAFT PLACEHOLDER CONTENT — replace with verified NexCraft metrics, fees & outcomes before launch
  ...NEW_ACADEMY_COURSES,
];

export const HUB_CAPSTONES: CapstoneProject[] = [
  {
    "title": "RAG Document Copilot for Manufacturing",
    "problem": "Shop-floor teams need cited answers from drawings and SOPs.",
    "tools": [
      "Python",
      "LangChain",
      "FastAPI"
    ],
    "outcome": "Answers questions with cited passages.",
    "image": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80"
  },
  {
    "title": "E-Commerce Demand Forecasting Dashboard",
    "problem": "Merchandising teams need a weekly view of demand and stock risk.",
    "tools": [
      "Python",
      "SQL",
      "Power BI"
    ],
    "outcome": "Shows weekly demand, stock risk, and a reorder recommendation.",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
  },
  {
    "title": "Commercial BIM Structural Model",
    "problem": "A small commercial floor plate needs a coordinated model and sheet set.",
    "tools": [
      "Revit",
      "Navisworks"
    ],
    "outcome": "A coordinated model and documentation set.",
    "image": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80"
  }
];

export { FLAGSHIP_SLUG, courseMetaDescription, resolveCourseLanding } from "./academyCourseLanding";

export function getSchool(slug: string): School | undefined {
  return SCHOOLS.find((school) => school.slug === slug);
}

export function getCourse(slug: string): Course | undefined {
  return COURSES.find((course) => course.slug === slug);
}

export function getCoursesForSchool(slug: string): Course[] {
  const school = getSchool(slug);
  if (!school) return [];
  if (school.crossListedSlugs?.length) {
    return school.crossListedSlugs.map((courseSlug) => getCourse(courseSlug)).filter((course): course is Course => Boolean(course));
  }
  return COURSES.filter((course) => course.schoolSlug === slug);
}

export function getAllSchoolSlugs(): string[] {
  return SCHOOLS.map((school) => school.slug);
}

export function getAllCourseSlugs(): string[] {
  return COURSES.map((course) => course.slug);
}

export function getFeaturedCourses(schoolSlug = "all"): Course[] {
  const pool = schoolSlug === "all" ? COURSES.filter((course) => course.featured) : getCoursesForSchool(schoolSlug);
  return pool;
}
