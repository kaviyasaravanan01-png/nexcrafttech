const products = {
  "manufacturing-ai-intelligence": {
    slug: "manufacturing-ai-intelligence",
    name: "Manufacturing AI Intelligence",
    brandName: "NexAI Manufacturing Suite",
    subtitle: "AI CAD/CAM, document intelligence, and shop-floor visibility in one platform",
    tagline:
      "Unified manufacturing intelligence: grounded document Q&A, live router and job balance, and AI-assisted process planning with G-code and cut simulation.",
    shortDescription:
      "Manufacturing AI Intelligence connects your drawings, inspection records, purchase orders, and shop data to a conversational assistant and a CAPP studio. Teams search and cite documents, track released routers and quantities, and move from drawing to routing, G-code, cycle-time estimates, and 3D cut simulation—in the cloud or on your infrastructure.",
    description:
      "Manufacturing AI Intelligence is an end-to-end platform for precision manufacturing and job-shop operations. It combines retrieval-augmented document search, shop-floor SQL intelligence, and computer-aided process planning (CAPP) in a single modern web application. Operations and quality teams use Ask AI to ask natural-language questions about indexed PDFs, Word files, spreadsheets, and images—with answers tied to source pages where applicable. Planners and programmers use Studio to upload drawings or CAD, review features, build operation sequences, edit G-code, estimate cutting loads and cycle times, and visualize toolpaths—including advanced simulation for tilted and specialized tooling where programs require it. Production supervisors use Routers to see released jobs, order quantities, scrap and WIP balance, due dates, and current location—the same job-balance logic the AI can query in chat. The platform supports cloud pilot deployments for fast evaluation and customized or on-premise delivery for data residency, ITAR-style controls, ERP/SAP alignment, and customer-specific workflows.",
    url: "https://aicadcamnew.vercel.app",
    tryUrl: "https://aicadcamnew.vercel.app",
    primaryCtaLabel: "Visit live",
    secondaryCtaLabel: "Open live demo",
    preview: "/products/manufacturing-ai-intelligence.png",
    homeSummary: "Search drawings and shop records, then plan the job from routing through G-code.",
    homePoints: [
      "Cited answers from drawings, inspection reports, and purchase orders",
      "Router balances and process planning in one shop workflow",
      "Drawing-to-G-code planning with time estimates before metal is cut",
    ],
    color: "#f97316",
    category: "Manufacturing · AI · CAD/CAM · Document management · MES-adjacent",
    status: "Live demo",
    role: "Founder / Product",
    year: "2026",
    video: null,
    tags: ["Manufacturing", "AI", "CAD/CAM", "CAPP", "RAG", "MES-adjacent", "On-prem"],
    features: [
      { name: "Ask AI (Manufacturing RAG)", benefit: "Conversational search over drawings, inspection reports, POs, inventory sheets, and catalogs — with deduplicated source citations" },
      { name: "Shop-floor questions", benefit: "Ask about routers, quantities, labor, and quality views from the structured shop database" },
      { name: "Multi-intent routing", benefit: "Routes queries to documents, shop data, or general manufacturing guidance" },
      { name: "Saved chat sessions", benefit: "Keep Ask AI threads for later review" },
      { name: "Document ingestion", benefit: "PDF, DOCX, XLSX/XLS, CSV, images, and plain text with chunking, embedding, and reranking" },
      { name: "Library management", benefit: "Admin upload, ingestion dashboard, and telemetry" },
      { name: "Routers & shop visibility", benefit: "Released jobs filtered by status and part; running, waiting, scrap, finished, shipped vs order qty" },
      { name: "Router drill-down", benefit: "Per-job quantities, scrap/WIP balance, due dates, and current location" },
      { name: "CAPP Studio", benefit: "Drawing upload and feature reading (2D PDF/image; STEP for 3D context)" },
      { name: "Stage-based routing", benefit: "Turning, VMC, bandsaw, deburr, pack, and more" },
      { name: "G-code + posts", benefit: "Monaco editor with Fanuc, Haas, and Siemens-style post selection" },
      { name: "Time & load estimates", benefit: "Cutting-parameter library, load estimates, per-part and setup cycle times" },
      { name: "3D cut simulation", benefit: "Height-map and voxel paths for multi-axis and special tools" },
      { name: "AS9102 FAI", benefit: "First Article Inspection form workflow for aerospace / precision shops" },
      { name: "Program checking", benefit: "Built-in and MechSimulator-oriented program checking" },
      { name: "Admin & governance", benefit: "Audit trail views and cloud vs on-prem deployment modes" },
    ],
    audience: [
      "CNC job shops and contract manufacturers",
      "Aerospace / precision shops needing traceability and FAI support",
      "Teams drowning in PDF drawings, inspection sheets, and Excel trackers",
      "Companies evaluating AI grounded in their documents and ERP/shop data — not generic chat",
    ],
    howItWorks: [
      "Ingest drawings, inspection records, POs, and shop files into the document library.",
      "Ask AI for cited answers from documents or live router / quantity questions from shop views.",
      "Open Studio: upload a drawing or STEP, review features, and build the operation sequence.",
      "Generate and edit G-code, estimate loads and cycle times, then simulate the cut.",
      "Track released routers on the floor — the same balances Ask AI can query in chat.",
    ],
    pricing: [
      { plan: "Cloud pilot", price: "Contact", highlights: "Hosted demo / tenant on Vercel + Supabase — request a demo" },
      { plan: "Customized SaaS", price: "Scoped", highlights: "Branding, workflows, extra doc types, SAP/shop integrations, RBAC" },
      { plan: "On-premise", price: "Assessment", highlights: "Docker / on-prem LLM, vector DB, object storage; air-gapped option" },
    ],
    pricingHeading: "Deployment & services",
    offerings: [
      { plan: "Cloud pilot", what: "Hosted demo / tenant on Vercel + Supabase stack" },
      { plan: "Customized SaaS", what: "Branding, workflows, extra doc types, SAP/shop integrations, RBAC" },
      { plan: "On-premise", what: "Docker/on-prem LLM, vector DB, object storage; air-gapped option" },
    ],
    techStack: [
      { label: "Frontend", value: "Next.js, React, TypeScript" },
      { label: "Ask AI", value: "LangGraph-style agent + RAG" },
      { label: "Search", value: "Vector search + reranking (Voyage-class embeddings in cloud)" },
      { label: "Shop data", value: "PostgreSQL views with SQL guardrails for chat" },
      { label: "Simulation", value: "Three.js; PDF/drawing parsing pipeline" },
      { label: "Deploy", value: "Cloud (Vercel + Supabase) or on-prem provider swap (storage, vector, LLM)" },
    ],
    architecture:
      "Designed for cloud and on-prem provider swap for storage, vector search, and LLMs. Production hardening (login, tenant isolation, SSO) is available as part of custom and on-prem projects.",
    differentiatorsTitle: "Value — three pillars",
    differentiators: [
      {
        vs: "scattered PDFs and Excel",
        points: ["One place to query drawings, reports, and POs", "Cited sources, not guesswork", "Saved sessions for quality and ops"],
      },
      {
        vs: "shop boards nobody queries",
        points: ["Router balances and status in one list", "Ask AI can answer the same job-balance questions", "Drill-down per released router"],
      },
      {
        vs: "CAM before the routing is proven",
        points: ["Drawing → operations → G-code", "Simulation and time estimates before metal is cut", "AS9102 FAI workflow for controlled shops"],
      },
    ],
    scopeNotes: [
      "Ask AI searches ingested documents, not raw CAD files in the library (STEP is emphasized in Studio, not RAG).",
      "Cycle times and cutting loads are estimates; validate on machine.",
      "Post-processors and simulation should be proven on your controllers before production use.",
      "Production hardening (login, tenant isolation, SSO) can be part of custom / on-prem projects.",
    ],
    links: [
      { label: "Live demo", href: "https://aicadcamnew.vercel.app" },
      { label: "Request demo", href: "/#contact" },
      { label: "Schedule discovery", href: "/#contact" },
      { label: "On-prem assessment", href: "/#contact" },
    ],
    seoKeywords:
      "manufacturing AI, RAG drawings, CAPP software, G-code generation, CNC simulation, shop floor router, inspection document search, on-prem manufacturing AI, NexAI Manufacturing Suite, Nexcraft Tech",
    ogDescription:
      "AI platform for manufacturers: cited document Q&A, router job balance, and CAD/CAM studio with G-code, simulation, and AS9102. Cloud or on-prem.",
    seoTitle: "Manufacturing AI Intelligence | Document RAG, Shop Routers & CAPP Studio",
  },
  vantahire: {
    slug: "vantahire",
    name: "VantaHire",
    subtitle: "AI-Powered Job Search Automation",
    tagline:
      "VantaHire uses AI to tailor resumes, auto-apply on LinkedIn & Naukri, and track applications so job seekers land interviews faster.",
    shortDescription:
      "VantaHire is an AI job-application platform for job seekers. Upload your resume, set preferences, and let the agent apply on LinkedIn and Naukri with ATS-optimized resumes. Includes match scoring, cover letters, interview prep, and live cloud apply with desktop agent support.",
    description:
      "VantaHire is an AI job-application platform for job seekers who want interviews faster — without spending hours on every LinkedIn and Naukri listing. Upload your resume, set role and location preferences, then launch auto or semi-auto apply. Resume Studio rewrites your CV for each job description, the Match Score Engine ranks fit, Cover Letter AI drafts tailored letters, and Interview Prep helps you get ready. Track every application with analytics. Cloud apply shows a live browser view; the desktop agent (VantaHire.exe) can run applies on your own machine. Free, Pro, and Premium plans via Razorpay.",
    url: "https://aijobassist-lime.vercel.app",
    tryUrl: "https://aijobassist-lime.vercel.app",
    primaryCtaLabel: "Try free",
    secondaryCtaLabel: "Start free",
    preview: "/products/vantahire.png",
    homeSummary: "Tailor each resume, apply on LinkedIn and Naukri, and track every application.",
    homePoints: [
      "Job-specific resumes and match scores before you apply",
      "Application tracking from first submit through interview",
      "Cover letters and interview prep in the same search flow",
    ],
    color: "#3b82f6",
    category: "SaaS · AI · Career / Job Search",
    status: "Live",
    role: "Founder / Full-stack developer",
    year: "2026",
    video: null,
    tags: ["Next.js", "Supabase", "Claude AI", "Playwright", "Razorpay", "Railway"],
    features: [
      { name: "AI Auto-Apply", benefit: "Apply on LinkedIn and Naukri with AI-assisted workflows" },
      { name: "Resume Studio", benefit: "JD-based resume tailoring for ATS-friendly applications" },
      { name: "Match Score Engine", benefit: "Score how well your profile fits each role" },
      { name: "Cover Letter AI", benefit: "Generate tailored cover letters per job" },
      { name: "Interview Prep", benefit: "Practice and prepare for interviews with AI" },
      { name: "Application Tracker", benefit: "Track applications and see analytics in one place" },
      { name: "Cloud Apply", benefit: "Live browser view while cloud agents apply for you" },
      { name: "Desktop Agent", benefit: "VantaHire.exe runs applies on your own machine" },
    ],
    audience: [
      "Freshers and campus hires applying at volume",
      "Experienced professionals targeting LinkedIn + Naukri roles",
      "Career switchers who need tailored resumes per JD",
      "Anyone tired of copy-paste applications every night",
      "Job seekers who want interview prep and tracking in one tool",
    ],
    howItWorks: [
      "Upload your resume.",
      "Set role, location, and platform preferences (LinkedIn / Naukri).",
      "Launch auto or semi-auto apply.",
      "Track applications and optimize with match scores and analytics.",
    ],
    pricing: [
      { plan: "Free", price: "₹0", highlights: "Limited AI & semi-auto apply — start free" },
      { plan: "Pro", price: "₹999/mo", highlights: "Higher AI limits and automation for serious searchers" },
      { plan: "Premium", price: "₹1,999/mo", highlights: "Full automation, priority features, max throughput" },
    ],
    techStack: [
      { label: "Frontend", value: "Next.js" },
      { label: "Backend & Auth", value: "Supabase" },
      { label: "AI", value: "Claude AI" },
      { label: "Automation", value: "Playwright" },
      { label: "Payments", value: "Razorpay" },
      { label: "Infra", value: "Vercel + Railway" },
    ],
    differentiatorsTitle: "Why VantaHire",
    differentiators: [
      {
        vs: "Manual LinkedIn / Naukri apply",
        points: ["Apply at scale", "JD-tailored resumes", "Track everything in one dashboard"],
      },
      {
        vs: "Generic resume builders",
        points: ["Auto-apply + match scoring", "Cover letters per role", "Cloud + desktop agent options"],
      },
      {
        vs: "Spray-and-pray bots",
        points: ["ATS-aware Resume Studio", "Semi-auto control when you want it", "Interview prep included"],
      },
    ],
    links: [
      { label: "Try VantaHire", href: "https://aijobassist-lime.vercel.app" },
      { label: "Start free", href: "https://aijobassist-lime.vercel.app" },
    ],
    seoKeywords:
      "VantaHire, AI job search, LinkedIn auto apply, Naukri auto apply, AI resume tailor, ATS resume, job application tracker, Claude AI job search, automate job applications India",
    ogDescription:
      "VantaHire — AI job search automation for LinkedIn and Naukri. Tailor resumes, auto-apply, and track applications with Claude-powered AI.",
  },
  "ai-call-assistant": {
    slug: "ai-call-assistant",
    name: "AI Call Assistant",
    subtitle: "AI Receptionist for Business Calls",
    tagline:
      "Never miss a customer call — AI receptionist for inquiries, pricing, and live transfer.",
    shortDescription:
      "AI phone receptionist that answers business calls 24/7, answers product and FAQ questions, applies pricing rules, and can transfer to a human when needed.",
    description:
      "AI Call Assistant is a voice AI receptionist for businesses. Callers dial a number and speak to an AI agent that knows the company’s products, showrooms, hours, and policies. It can quote prices within set limits, handle basic negotiation rules, take messages, and escalate to live staff. Owners manage everything from a web dashboard — business profile, product catalog, knowledge base, offer rules, agents, and call history. Built for showrooms, service businesses, and any team that loses leads when the phone goes unanswered.",
    url: "https://aicallassistant.vercel.app/",
    tryUrl: "https://aicallassistant.vercel.app/",
    primaryCtaLabel: "Visit live",
    secondaryCtaLabel: "Try demo",
    preview: "/products/ai-call-assistant.png",
    homeSummary: "Answer customer calls around the clock, quote within your rules, and transfer when a person is needed.",
    homePoints: [
      "24/7 answers from your catalog, hours, and policies",
      "Live transfer to staff when the caller needs a person",
      "Call summaries and history in one owner dashboard",
    ],
    demoNumber: "+1 (346) 359-1699",
    demoNote: "US test line — Living Fire / luxury fireplaces sample",
    color: "#8b5cf6",
    category: "SaaS · Voice AI · Customer Support",
    status: "Live",
    role: "Founder / Full-stack developer",
    year: "2026",
    video: null,
    tags: ["Next.js", "Supabase", "Vapi", "Claude", "Voyage AI", "Voice AI"],
    features: [
      { name: "24/7 Call Handling", benefit: "Inbound calls answered any time — no missed leads after hours" },
      { name: "Product & Knowledge Answers", benefit: "Answers from your catalog, FAQs, hours, and policies" },
      { name: "Offer / Min-Price Rules", benefit: "Quotes within limits and applies negotiation rules you set" },
      { name: "Human Call Transfer", benefit: "Escalates to live staff when the caller needs a person" },
      { name: "Call Summaries & History", benefit: "Dashboard with transcripts, summaries, and past calls" },
      { name: "Multi-language Ready", benefit: "Built to support callers in more than one language" },
      { name: "Business Profile Dashboard", benefit: "Manage profile, agents, catalog, and knowledge base" },
      { name: "Offer Rules Engine", benefit: "Control discount floors and pricing behavior per product" },
    ],
    audience: [
      "Showrooms & retailers — product questions and pricing after hours",
      "Service businesses — booking inquiries and FAQ without staffing phones",
      "Agencies managing multiple client phone lines",
      "Founders who lose leads when calls go to voicemail",
      "Luxury / high-touch brands needing polite, consistent answers",
      "Teams that want call history and summaries in one dashboard",
    ],
    howItWorks: [
      "Set up your business profile, products, and knowledge base in the dashboard.",
      "Configure offer rules (min price, discounts) and transfer numbers.",
      "Connect a phone number via the voice platform (Vapi).",
      "Callers dial in — the AI answers with your data and policies.",
      "Review call summaries and history; transfer to humans when needed.",
    ],
    pricing: [
      { plan: "Demo", price: "Free to try", highlights: "Call the US demo line to hear a live sample receptionist" },
      { plan: "Custom", price: "Contact us", highlights: "Number provisioning, knowledge setup, and agent tuning" },
    ],
    techStack: [
      { label: "Frontend", value: "Next.js, React, Tailwind CSS" },
      { label: "Backend & Auth", value: "Supabase" },
      { label: "Voice", value: "Vapi (inbound AI phone agents)" },
      { label: "LLM", value: "Claude" },
      { label: "Search / RAG", value: "Voyage AI embeddings" },
      { label: "Hosting", value: "Vercel" },
    ],
    differentiatorsTitle: "Why AI Call Assistant",
    differentiators: [
      {
        vs: "Missed calls / voicemail",
        points: ["24/7 answer rate", "Immediate FAQ & product replies", "Capture intent instead of a silent inbox"],
      },
      {
        vs: "Basic IVR menus",
        points: ["Natural conversation", "Pricing rules & negotiation floors", "Knowledge grounded in your catalog"],
      },
      {
        vs: "Human-only reception",
        points: ["Scales without headcount", "Consistent answers", "Transfer only when a human is needed"],
      },
    ],
    links: [
      { label: "Live App", href: "https://aicallassistant.vercel.app/" },
      { label: "Demo call (US)", href: "tel:+13463591699" },
    ],
    seoKeywords:
      "AI receptionist, AI call assistant, AI phone answering, voice AI for business, automated phone receptionist, call transfer AI, Vapi AI receptionist, never miss a call AI",
    ogDescription: "24/7 AI phone receptionist — inquiries, pricing rules, and live human transfer.",
  },
  whatsappcrm: {
    slug: "whatsappcrm",
    name: "WhatsApp CRM",
    subtitle: "Bulk Messenger & Campaign Manager",
    tagline:
      "Send personalised bulk WhatsApp messages like a human — random delays, message spinning, scheduling, live logs, and full campaign analytics. Built for businesses that need scale without bans.",
    shortDescription:
      "WhatsApp CRM is a SaaS tool that lets you send bulk WhatsApp messages with human-like behaviour — random delays, message variations, typing simulation, CSV contacts, campaign scheduling, and live delivery logs.",
    description:
      "WhatsApp CRM is a full SaaS bulk messenger built for businesses, agencies, and marketers. Import contacts via CSV, compose messages with variables like {{name}} and {{phone}}, attach images/PDFs/videos, and send campaigns with human-like random delays and message spinning to avoid WhatsApp bans. Schedule campaigns for specific times, set recurring sends, and monitor every message in real-time via live logs. Full campaign history, retry failed messages, and Razorpay subscription billing. Multi-provider fallback: Baileys → whatsapp-web.js → WPPConnect.",
    url: "/whatsapp-crm/dashboard",
    tryUrl: "/whatsapp-crm/login",
    primaryCtaLabel: "Open dashboard",
    preview: "/products/whatsappcrm.png",
    homeSummary: "Send personalised WhatsApp campaigns with scheduling, contact import, and live delivery logs.",
    homePoints: [
      "CSV import and a personalised message for each contact",
      "Schedule campaigns and watch delivery in real time",
      "Attach images, PDFs, and videos to campaign messages",
    ],
    color: "#25D366",
    category: "SaaS · Business Tools · Marketing",
    status: "Beta",
    role: "Founder / Full-stack developer",
    year: "2026",
    video: null,
    tags: ["Next.js", "Node.js", "Baileys", "Socket.IO", "BullMQ", "Supabase"],
    features: [
      { name: "Bulk Messaging", benefit: "Send to thousands of contacts with one campaign" },
      { name: "Human-like Delays", benefit: "Random min–max delay between messages to avoid bans" },
      { name: "Message Spinning", benefit: "Auto-varies emojis and phrasing so no two messages are identical" },
      { name: "Typing Simulation", benefit: "Sends typing status before each message like a real person" },
      { name: "CSV Import", benefit: "Upload contact lists directly from Excel or Google Sheets" },
      { name: "Variable Support", benefit: "{{name}}, {{phone}} personalise every message" },
      { name: "Attachments", benefit: "Send images, PDFs, and videos with your messages" },
      { name: "Campaign Scheduling", benefit: "Schedule campaigns for any date/time or set recurring sends" },
      { name: "Live Logs", benefit: "Real-time console shows sent, waiting, and failed per message" },
      { name: "Multi-provider Fallback", benefit: "Baileys → WWebJS → WPPConnect — auto-switches on failure" },
      { name: "Campaign History", benefit: "Full record of every campaign with stats and logs" },
      { name: "Razorpay Billing", benefit: "Subscription plans with INR/USD pricing" },
    ],
    audience: [
      "Small businesses — send offers and updates to customer lists",
      "Marketing agencies — manage multiple client WhatsApp campaigns",
      "E-commerce stores — abandoned cart, order updates, promotions",
      "Coaches & educators — batch communicate with students",
      "Event managers — bulk invites and reminders",
      "Freelancers — client outreach at scale",
    ],
    howItWorks: [
      "Connect your WhatsApp by scanning a QR code.",
      "Import contacts via CSV or add them manually.",
      "Compose your message with {{name}} variables and optional attachments.",
      "Set random delay (e.g. 2–8 seconds) and message spin rules.",
      "Start campaign — watch live logs as each message sends.",
    ],
    pricing: [
      { plan: "Free", price: "₹0", highlights: "50 messages/day, 100 contacts, basic campaigns" },
      { plan: "Starter", price: "₹499/mo", highlights: "500 messages/day, 1,000 contacts, scheduling" },
      { plan: "Pro", price: "₹1,499/mo", highlights: "5,000 messages/day, 10,000 contacts, multi-device" },
      { plan: "Business", price: "₹3,999/mo", highlights: "Unlimited messages, unlimited contacts, API access" },
    ],
    techStack: [
      { label: "Frontend", value: "Next.js 16, React, Tailwind CSS" },
      { label: "Backend", value: "Node.js, Express, Socket.IO, Railway" },
      { label: "Queue", value: "BullMQ + Redis" },
      { label: "WhatsApp", value: "Baileys + whatsapp-web.js + WPPConnect" },
      { label: "Auth & DB", value: "Supabase" },
      { label: "Payments", value: "Razorpay" },
    ],
    differentiators: [
      {
        vs: "Manual WhatsApp sending",
        points: ["100× faster", "Personalised at scale", "Scheduled & automated"],
      },
      {
        vs: "Other bulk tools",
        points: ["Human-like delays prevent bans", "Multi-provider fallback", "Live logs per message"],
      },
      {
        vs: "Official WhatsApp API",
        points: ["No approval needed", "Works immediately", "Free tier available"],
      },
    ],
    links: [
      { label: "Open Dashboard", href: "/whatsapp-crm/dashboard" },
      { label: "Get Started Free", href: "/whatsapp-crm/login" },
    ],
    seoKeywords:
      "WhatsApp bulk messenger, WhatsApp CRM, bulk WhatsApp sender, WhatsApp campaign manager, WhatsApp marketing tool, send bulk messages WhatsApp India",
  },
  "pdf-ai": {
    slug: "pdf-ai",
    name: "PDF AI",
    subtitle: "Document & Image Intelligence Platform",
    tagline:
      "61+ free document & image tools — merge, convert, AI analysis, and more. Processed in your browser when possible · Enterprise-grade AI features.",
    shortDescription:
      "PDF AI is a full-featured iLovePDF-style document intelligence platform with 61 tools for PDF editing, image processing, AI-powered document workflows, and legal metadata stripping. Most processing runs in the browser for privacy; server-side features include real AES PDF encryption and Office conversions via self-hosted Stirling-PDF.",
    description:
      "Built as a modern alternative to iLovePDF/Smallpdf, PDF AI bundles 32 PDF tools, 21 image tools, 7 AI tools, and a Legal Vault into one fast Next.js app. Users can merge, split, rotate, protect, watermark, redact, sign, and convert documents without uploading sensitive files to third-party APIs when browser processing is enough. Standout technical work includes real PDF password protect/unlock (AES-256 via cryptpdf, optional qpdf), PDF→Word/Excel/PowerPoint through a self-hosted Stirling-PDF backend on Railway (LibreOffice + Tabula — no paid conversion API), a shared tool workspace UI with drag-and-drop uploads and processing overlays, and architecture ready for Supabase auth, Stripe billing, and OpenAI-powered AI tools. Deployed on Vercel with a separate Stirling-PDF Docker service on Railway for Office conversions.",
    url: "https://pdftoimg-steel.vercel.app/",
    tryUrl: "https://github.com/Anand-Anathur-Elangovan/pdftoimg",
    primaryCtaLabel: "Visit live",
    preview: "/products/pdf-ai.png",
    homeSummary: "Merge, convert, protect, and review documents in one browser workspace.",
    homePoints: [
      "True AES-256 encryption — password-protect sensitive documents directly in your browser",
      "Seamless Office conversion — convert PDFs to editable Word, Excel, and PowerPoint files",
      "Browser-first tools so files can stay on the device when processing allows",
    ],
    color: "#ef4444",
    category: "SaaS · Web App · Document Tools · AI Platform",
    status: "Live",
    role: "Founder / Full-stack developer (in-house)",
    year: "2025–2026",
    video: "/video/aipdf.mp4",
    videoMeta: {
      title: "PDF AI Demo — 61+ Document & Image Tools",
      description:
        "See PDF AI in action: merge PDFs, convert to Word, compress images, and explore 61+ browser-first document tools with AI workflows.",
      uploadDate: "2026-07-05T00:00:00+00:00",
      thumbnailUrl: "/opengraph-image",
    },
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "PDF", "SaaS", "AI", "Vercel", "Railway", "Docker", "Supabase", "Stripe"],
    features: [
      { name: "61 Tools", benefit: "32 PDF + 21 Image + 7 AI + Legal Vault in one platform" },
      { name: "Browser-first Privacy", benefit: "pdf-lib, pdf.js, canvas — files stay local when possible" },
      { name: "True AES-256 encryption", benefit: "Password-protect sensitive documents directly in your browser" },
      { name: "Seamless Office conversion", benefit: "Convert PDFs to editable Word, Excel, and PowerPoint files" },
      { name: "Shared Workspace UI", benefit: "Drag-and-drop uploads, file previews, loaders, page picker" },
      { name: "Modern Stack", benefit: "Next.js 15 + React 19 + Tailwind — production on Vercel" },
      { name: "Monetization-ready", benefit: "Stripe webhooks, AI credits, Pro tier schema (Supabase)" },
      { name: "Legal Vault", benefit: "Browser-only metadata stripper for sensitive documents" },
    ],
    toolBreakdown: [
      { category: "PDF Tools", count: 32, summary: "Merge, Split, Rotate, Protect, Unlock, Watermark, PDF→Word/Excel/PPT, OCR, Redact, Sign, and more" },
      { category: "Image Tools", count: 21, summary: "Compress, Crop, Resize, AI Upscale, QR, Favicon, Collage, Remove Background, and more" },
      { category: "AI Tools", count: 7, summary: "Chat with PDF, Multi-Doc Synthesis, Semantic Search, Smart Redaction, Translate, Smart Form Fill" },
      { category: "Legal Vault", count: 1, summary: "Metadata stripper — browser-only, no server upload" },
    ],
    audience: [
      "Students & professionals — merge, split, and convert documents daily",
      "Small businesses — watermark, protect, and batch-process PDFs without subscriptions",
      "Legal & compliance teams — metadata stripping and redaction workflows",
      "Developers — open-source stack, self-hosted Stirling-PDF, GitHub repo",
      "Privacy-conscious users — browser-first processing avoids third-party uploads",
      "Teams needing Office conversion — PDF to Word/Excel/PowerPoint without paid APIs",
    ],
    howItWorks: [
      "Open pdftoimg-steel.vercel.app and pick a tool from the homepage grid.",
      "Drag-and-drop your file into the shared workspace UI.",
      "Processing runs in-browser (pdf-lib/pdf.js) or via API routes when needed.",
      "Office conversions route to Stirling-PDF on Railway (LibreOffice + Tabula).",
      "Download the result — no account required for most free tools.",
    ],
    pricing: [
      { plan: "Free", price: "$0", highlights: "61 tools, browser PDF/image processing, protect/unlock API, Office conversion" },
      { plan: "Pro", price: "Soon", highlights: "AI credits, Chat with PDF, Stripe billing — schema & routes ready" },
    ],
    techStack: [
      { label: "Frontend", value: "Next.js 15, React 19, TypeScript, Tailwind CSS, Lucide icons" },
      { label: "PDF (browser)", value: "pdf-lib, pdf.js, jszip" },
      { label: "PDF (server)", value: "cryptpdf, node-qpdf2, Stirling-PDF HTTP API" },
      { label: "Backend services", value: "Supabase (auth/DB/pgvector), OpenAI API, Stripe" },
      { label: "Infrastructure", value: "Vercel (Next.js app), Railway (Stirling-PDF Docker)" },
      { label: "DevOps", value: "Docker Compose for local Stirling, GitHub CI-ready structure" },
    ],
    architecture:
      "Browser → Next.js (Vercel or localhost:3000) → API routes → Stirling-PDF on Railway for Office conversion. Separate deployments: (1) Next.js app at pdftoimg-steel.vercel.app (2) Stirling at pdftoimg-production-d52d.up.railway.app",
    differentiatorsTitle: "Why PDF AI",
    differentiators: [
      {
        vs: "iLovePDF / Smallpdf",
        points: ["Browser-first privacy", "Real AES encryption", "Self-hosted Office conversion — no paid API"],
      },
      {
        vs: "Desktop PDF apps",
        points: ["No install required", "61 tools in one tab", "Free tier with full tool access"],
      },
      {
        vs: "Basic online converters",
        points: ["AI document workflows", "Legal metadata stripper", "Production architecture on Vercel + Railway"],
      },
    ],
    completionNotes: {
      shipped: [
        "61 tools UI with shared workspace",
        "Browser PDF/image processing",
        "Protect/unlock API (AES-256)",
        "Stirling-PDF Office conversion",
        "Vercel deploy + Railway Stirling backend",
      ],
      phase2: [
        "Supabase auth login (schema ready)",
        "OpenAI keys for AI tools (routes exist)",
        "Stripe live billing (webhooks ready)",
      ],
    },
    links: [
      { label: "Visit Live Site", href: "https://pdftoimg-steel.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Anand-Anathur-Elangovan/pdftoimg" },
      { label: "Stirling Backend", href: "https://pdftoimg-production-d52d.up.railway.app" },
    ],
    seoKeywords:
      "PDF tools, merge PDF, PDF to Word, image compressor, AI PDF chat, document converter, free PDF editor, PDF AI, iLovePDF alternative, Smallpdf alternative",
    ogDescription: "Processed in your browser when possible · Enterprise-grade AI features",
  },
  camtocode: {
    slug: "camtocode",
    name: "CamToCode",
    subtitle: "Camera to Code with AI Vision OCR",
    tagline:
      "Point your phone at code on any screen. Get clean, copy-ready source code in seconds — with AI Fix, Scan & Answer, and free Scroll Automation for office laptops.",
    shortDescription:
      "CamToCode is a web application that turns your phone camera into a code scanner built specifically for developers and students. Unlike generic OCR apps, it preserves indentation, brackets, and programming symbols using AI Vision OCR (Quick, Standard, Smart, and Precision tiers). Scan Python, JavaScript, Java, C++, and 15+ languages from laptop screens, whiteboards, or printed notes.",
    description:
      "CamToCode is a web application that turns your phone camera into a code scanner built specifically for developers and students. Unlike generic OCR apps, it preserves indentation, brackets, and programming symbols using AI Vision OCR (Quick, Standard, Smart, and Precision tiers). Scan Python, JavaScript, Java, C++, and 15+ languages from laptop screens, whiteboards, or printed notes. Auto Re-capture merges long files across multiple camera captures. Scan & Answer and Instant Answer handle MCQs and exam questions. Exports save to cloud history with view, edit, delete, and social share. Scroll Automation is a unique free tool: open a local file in the browser and auto-scroll sections while the phone captures — no install, no API, ideal for corporate laptops that block extensions. Free tier available. Paid plans from $5/month.",
    url: "https://camtocode.com",
    tryUrl: "https://camtocode.com/try",
    primaryCtaLabel: "Try free",
    preview: "/products/camtocode.png",
    homeSummary: "Point a phone camera at code on a screen and get copy-ready source in seconds.",
    homePoints: [
      "Code-aware capture that keeps indentation and symbols",
      "Runs in the browser on locked-down office laptops",
      "A free guest scan is available without creating an account",
    ],
    scrollUrl: "https://camtocode.com/scroll",
    docsUrl: "https://camtocode.com/docs",
    blogUrl: "https://camtocode.com/blog",
    privacyUrl: "https://camtocode.com/privacy",
    supportEmail: "support@camtocode.com",
    color: "#06b6d4",
    category: "SaaS · Developer Tools · AI",
    status: "Live",
    role: "Founder / Full-stack developer",
    year: "2025–2026",
    video: "/video/camtocode-demo.mp4",
    videoMeta: {
      title: "CamToCode Demo — Scan Code with Your Phone Camera",
      description:
        "See CamToCode in action: point your phone at code on a laptop screen and get clean, copy-ready source code in seconds using AI Vision OCR.",
      uploadDate: "2026-06-21T00:00:00+00:00",
      thumbnailUrl: "/opengraph-image",
    },
    tags: ["Next.js", "Flask", "Supabase", "Gemini", "Anthropic", "PWA"],
    features: [
      { name: "AI Vision OCR", benefit: "Accurate code from phone photos — not plain text OCR" },
      { name: "Quick / Standard / Smart / Precision OCR", benefit: "Speed vs accuracy tiers for every budget" },
      { name: "ROI crop & Enlarge mode", benefit: "Scan only the code block; fullscreen capture" },
      { name: "Auto Re-capture", benefit: "Multi-section long files without losing context" },
      { name: "Scroll Automation", benefit: "Free /scroll tool — auto-scroll local files, keyboard/timer modes" },
      { name: "Scan & Answer", benefit: "Accumulate scans → AI answers MCQs and problems" },
      { name: "Instant Answer", benefit: "One-shot MCQ/question capture" },
      { name: "AI Fix", benefit: "Syntax repair after OCR (paid tiers)" },
      { name: "Cloud History", benefit: "Save, view, edit, delete, download, share exports" },
      { name: "Guest demo", benefit: "1 free scan at /try without account" },
      { name: "PWA install", benefit: "Add to home screen on mobile" },
      { name: "Office-friendly", benefit: "Browser-only — no desktop install required" },
    ],
    audience: [
      "Software developers — capture snippets from meetings, docs, or pair sessions",
      "Students & bootcamp learners — digitize code from slides, books, or exams",
      "Interview candidates — practice on restricted office machines",
      "Corporate employees — IT blocks installs; CamToCode runs in browser",
      "Educators — demo code from physical whiteboards",
      "Freelancers & consultants — fast digitization on client sites",
    ],
    howItWorks: [
      "Open camtocode.com on your phone (or laptop for screen share mode).",
      "Point the camera at code on a screen or use Scroll Automation on laptop for long files.",
      "Crop region → Start/Stop capture (or single Photo).",
      "AI returns clean code → copy, save to history, or run AI Fix.",
      "For questions: enable Instant Answer or Scan & Answer.",
    ],
    pricing: [
      { plan: "Free", price: "$0", highlights: "3 AI scans/day, 20 scans/day, Scroll Automation, 5 Instant Answers/day" },
      { plan: "S&A Only", price: "$5/mo", highlights: "Scan & Answer focused" },
      { plan: "Starter", price: "$7/mo", highlights: "200 AI scans/day, AI Fix" },
      { plan: "Pro", price: "$18/mo", highlights: "500 AI scans/day, Precision OCR, bulk capture" },
      { plan: "Starter + S&A", price: "$10/mo", highlights: "Scanning + Scan & Answer" },
      { plan: "Pro + S&A", price: "$24/mo", highlights: "Full Pro + Scan & Answer" },
    ],
    techStack: [
      { label: "Frontend", value: "Next.js 16, TypeScript, Vercel" },
      { label: "Backend", value: "Python Flask, Socket.IO, Railway" },
      { label: "Auth & DB", value: "Supabase" },
      { label: "AI", value: "Google Gemini + Anthropic Claude" },
      { label: "Payments", value: "Razorpay" },
      { label: "Domain", value: "camtocode.com" },
    ],
    differentiators: [
      {
        vs: "Generic OCR (Lens, etc.)",
        points: ["Code-aware indentation", "Multi-frame consensus", "Scroll Automation (unique)"],
      },
      {
        vs: "Manual typing",
        points: ["10× faster", "Lower error rate", "Hands-free long files"],
      },
      {
        vs: "ChatGPT paste",
        points: ["Camera-first, no retyping", "Built for screen capture", "Structured export & history"],
      },
    ],
    links: [
      { label: "Home / App", href: "https://camtocode.com" },
      { label: "Free try (no login)", href: "https://camtocode.com/try" },
      { label: "Scroll Automation", href: "https://camtocode.com/scroll" },
      { label: "Documentation", href: "https://camtocode.com/docs" },
      { label: "Blog", href: "https://camtocode.com/blog" },
      { label: "Privacy", href: "https://camtocode.com/privacy" },
    ],
    seoKeywords:
      "CamToCode, camera to code, AI OCR scanner, scan code from phone, developer OCR, scroll automation, office laptop code capture, MCQ scanner, camtocode.com",
  },
};

export function getAllProductSlugs() {
  return Object.keys(products);
}

export function getProductBySlug(slug) {
  return products[slug] || null;
}

export function getAllProducts() {
  return Object.values(products);
}

export default products;
