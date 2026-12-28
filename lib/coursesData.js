/**
 * Course catalog — single source of truth for /courses, search, sitemap,
 * structured data and the chatbot.
 *
 * Syllabus content is a DRAFT for trainer review. Fees and batch dates are
 * intentionally not listed here: they are shared on the counselling call until
 * the fee structure is finalised.
 */

const UPDATED = "2026-12-18";

const courses = [
  /* ───────────── Software, AI & Data ───────────── */
  {
    slug: "software-engineering",
    category: "software-ai",
    title: "Software Engineering",
    tagline: "Programming, data structures and professional engineering practice.",
    summary:
      "Build a strong programming foundation with Python, data structures and algorithms, databases, Git workflows and testing — the base every software role expects.",
    level: "Beginner to job-ready",
    prerequisites: "No prior coding experience needed. Basic computer skills.",
    audience: [
      "Fresh graduates targeting software roles",
      "Career switchers moving into IT",
      "Students who want a solid base before specialising",
    ],
    outcomes: [
      "Write clean, tested Python programs",
      "Solve interview-style problems with core data structures and algorithms",
      "Design and query relational databases with SQL",
      "Work in a team with Git and GitHub pull requests",
    ],
    tools: ["Python", "Git & GitHub", "SQL", "VS Code", "Linux basics"],
    modules: [
      { title: "Programming fundamentals", topics: ["Variables, control flow, functions", "Collections and file handling", "Error handling and debugging"] },
      { title: "Data structures & algorithms", topics: ["Arrays, stacks, queues, linked lists", "Trees, hashing, sorting and searching", "Complexity analysis"] },
      { title: "Object-oriented design", topics: ["Classes and objects", "SOLID principles", "Common design patterns"] },
      { title: "Databases & SQL", topics: ["Relational modelling", "Joins, aggregates, indexes", "Transactions"] },
      { title: "Engineering practice", topics: ["Git branching and code review", "Unit testing", "SDLC and Agile ways of working"] },
      { title: "Capstone project", topics: ["Plan, build and present a complete application", "Code review with the trainer"] },
    ],
    projects: ["Command-line task manager with persistence", "Inventory system backed by SQL", "Capstone application of your choice"],
    roles: ["Associate Software Engineer", "Software Developer", "Python Developer"],
    seo: {
      title: "Software Engineering Course in Chennai — Online & Offline",
      description:
        "Learn Python, data structures, SQL and Git in a 2–3 month software engineering course at NexCraft Technologies, Chennai. Online and offline, weekday and weekend batches.",
      keywords: ["software engineering course Chennai", "python course Chennai", "data structures course", "learn programming Chennai"],
    },
  },
  {
    slug: "frontend-development",
    category: "software-ai",
    title: "Frontend Development",
    tagline: "Build fast, accessible interfaces with modern JavaScript and React.",
    summary:
      "Go from HTML and CSS to production React and Next.js apps — responsive layouts, state management, API integration, accessibility and performance.",
    level: "Beginner to job-ready",
    prerequisites: "No prior experience needed. Basic logical thinking.",
    audience: [
      "Beginners who want to become web developers",
      "Designers who want to build what they design",
      "Graduates targeting frontend roles",
    ],
    outcomes: [
      "Build responsive, accessible interfaces from scratch",
      "Create single-page apps with React and Next.js",
      "Integrate REST APIs and handle loading and error states",
      "Deploy projects and measure web performance",
    ],
    tools: ["HTML5 & CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Tailwind CSS", "Git & GitHub"],
    modules: [
      { title: "Web fundamentals", topics: ["Semantic HTML", "CSS layout: Flexbox and Grid", "Responsive design"] },
      { title: "JavaScript", topics: ["ES6+ syntax", "DOM and events", "Async programming and fetch"] },
      { title: "TypeScript essentials", topics: ["Types and interfaces", "Typing props and API data"] },
      { title: "React", topics: ["Components, props, state", "Hooks and context", "Forms and validation"] },
      { title: "Next.js & styling", topics: ["Routing and layouts", "Server vs client components", "Tailwind CSS"] },
      { title: "Quality & delivery", topics: ["Accessibility basics", "Performance and Core Web Vitals", "Deployment"] },
    ],
    projects: ["Responsive portfolio website", "E-commerce product listing with cart", "Dashboard consuming a live API"],
    roles: ["Frontend Developer", "React Developer", "UI Developer"],
    seo: {
      title: "Frontend Development Course in Chennai — React & Next.js",
      description:
        "Learn HTML, CSS, JavaScript, React and Next.js in a project-based frontend development course in Chennai. Online and offline, weekday and weekend batches.",
      keywords: ["frontend development course Chennai", "react course Chennai", "next.js training", "web development course"],
    },
  },
  {
    slug: "backend-engineering",
    category: "software-ai",
    title: "Backend Engineering",
    tagline: "Design APIs, databases and services that run reliably.",
    summary:
      "Build production-style backends with Node.js and PostgreSQL — REST APIs, authentication, caching, testing and containerised deployment.",
    level: "Beginner to intermediate",
    prerequisites: "Basic programming knowledge (any language) is helpful.",
    audience: [
      "Developers who want to move into backend roles",
      "Graduates targeting server-side engineering",
      "Frontend developers becoming full-stack",
    ],
    outcomes: [
      "Design and build secure REST APIs",
      "Model data in PostgreSQL and write efficient queries",
      "Implement authentication and authorisation",
      "Containerise and deploy a backend service",
    ],
    tools: ["Node.js", "Express", "PostgreSQL", "Redis", "Docker", "Postman", "Git & GitHub"],
    modules: [
      { title: "Server fundamentals", topics: ["HTTP and REST principles", "Node.js runtime", "Express routing and middleware"] },
      { title: "Databases", topics: ["PostgreSQL modelling", "Indexes and query tuning", "Migrations"] },
      { title: "Security", topics: ["Authentication with JWT and sessions", "Role-based access", "Input validation"] },
      { title: "Performance & reliability", topics: ["Caching with Redis", "Background jobs", "Logging and error handling"] },
      { title: "Testing & delivery", topics: ["API testing", "Docker", "CI basics and deployment"] },
      { title: "Capstone project", topics: ["Design and ship a multi-user API", "Documentation and review"] },
    ],
    projects: ["Authenticated blog or notes API", "Order management service with roles", "Capstone backend with deployment"],
    roles: ["Backend Developer", "Node.js Developer", "API Engineer"],
    seo: {
      title: "Backend Engineering Course in Chennai — Node.js & PostgreSQL",
      description:
        "Learn to build secure REST APIs with Node.js, PostgreSQL, Redis and Docker in a 2–3 month backend engineering course in Chennai. Online and offline.",
      keywords: ["backend development course Chennai", "node.js course Chennai", "API development training", "postgresql training"],
    },
  },
  {
    slug: "ai-full-stack-development",
    category: "software-ai",
    title: "AI Full Stack Development",
    tagline: "Ship complete web applications with AI features built in.",
    summary:
      "Combine modern full-stack development with LLM integration — build apps with a Next.js frontend, an API backend, a database, and features like document Q&A (RAG) and AI assistants.",
    level: "Intermediate (basic programming expected)",
    prerequisites: "Comfort with basic programming. HTML/CSS/JavaScript knowledge is helpful.",
    audience: [
      "Developers who want to add AI features to products",
      "Graduates targeting AI-enabled product roles",
      "Freelancers and founders building AI products",
    ],
    outcomes: [
      "Build full-stack apps with Next.js, an API layer and a database",
      "Integrate LLMs with well-designed prompts and structured outputs",
      "Build retrieval-augmented generation (RAG) over your own documents",
      "Deploy and monitor an AI-powered application",
    ],
    tools: ["Next.js & React", "Node.js / Python APIs", "Supabase / PostgreSQL", "LLM APIs", "Vector search", "Vercel"],
    modules: [
      { title: "Full-stack foundations", topics: ["Next.js app structure", "API routes and server logic", "Database design"] },
      { title: "Authentication & data", topics: ["User accounts", "Row-level security concepts", "File storage"] },
      { title: "Working with LLMs", topics: ["Prompt design", "Structured outputs and tool use", "Cost and latency basics"] },
      { title: "RAG applications", topics: ["Chunking and embeddings", "Vector search", "Citing sources in answers"] },
      { title: "Agents & automation", topics: ["Tool-calling workflows", "Guardrails and evaluation", "Human-in-the-loop design"] },
      { title: "Capstone project", topics: ["Plan, build and deploy an AI product", "Demo and review"] },
    ],
    projects: ["Chat with your documents (RAG) app", "AI assistant with tool calls", "Capstone AI product with login and database"],
    roles: ["Full Stack Developer", "AI Application Developer", "Product Engineer"],
    seo: {
      title: "AI Full Stack Development Course in Chennai — Next.js, LLMs & RAG",
      description:
        "Build full-stack apps with Next.js, databases and LLM features like RAG in a project-based AI full stack course in Chennai. Online and offline batches.",
      keywords: ["AI full stack course Chennai", "full stack development course Chennai", "RAG training", "LLM application development course"],
    },
  },
  {
    slug: "ai-engineer",
    category: "software-ai",
    title: "AI Engineer",
    tagline: "Machine learning, deep learning and LLM engineering, end to end.",
    summary:
      "Learn the practical AI engineering stack: Python, machine learning, neural networks, NLP and transformers, LLM applications, evaluation and deployment.",
    level: "Intermediate (Python basics expected)",
    prerequisites: "Basic Python and school-level mathematics.",
    audience: [
      "Graduates aiming for AI and ML roles",
      "Software developers moving into AI",
      "Analysts who want to build models and AI features",
    ],
    outcomes: [
      "Train and evaluate machine learning models",
      "Build neural networks with PyTorch",
      "Apply NLP and transformer models to real text problems",
      "Build, evaluate and deploy LLM-based applications",
    ],
    tools: ["Python", "NumPy & Pandas", "scikit-learn", "PyTorch", "Hugging Face", "LLM APIs", "FastAPI"],
    modules: [
      { title: "Python for AI", topics: ["NumPy and Pandas", "Data cleaning", "Visualisation"] },
      { title: "Machine learning", topics: ["Regression and classification", "Model evaluation and tuning", "Feature engineering"] },
      { title: "Deep learning", topics: ["Neural network basics", "Training with PyTorch", "Overfitting and regularisation"] },
      { title: "NLP & transformers", topics: ["Embeddings", "Transformer models", "Fine-tuning concepts"] },
      { title: "LLM engineering", topics: ["Prompting and structured outputs", "RAG pipelines", "Evaluation metrics for LLM apps"] },
      { title: "Deployment & capstone", topics: ["Serving models with FastAPI", "Monitoring basics", "End-to-end capstone"] },
    ],
    projects: ["Prediction model with full evaluation report", "Text classifier using transformers", "LLM-powered application with an evaluation suite"],
    roles: ["AI Engineer", "Machine Learning Engineer (entry level)", "NLP Engineer"],
    seo: {
      title: "AI Engineer Course in Chennai — Machine Learning, Deep Learning & LLMs",
      description:
        "Become job-ready as an AI engineer: Python, ML, PyTorch, NLP and LLM applications in a 2–3 month course in Chennai. Online and offline, weekday and weekend.",
      keywords: ["AI engineer course Chennai", "machine learning course Chennai", "deep learning training", "LLM course"],
    },
  },
  {
    slug: "data-science",
    category: "software-ai",
    title: "Data Science",
    tagline: "Turn raw data into decisions with statistics, ML and storytelling.",
    summary:
      "Learn the full analytics workflow — data cleaning, statistics, exploratory analysis, machine learning and dashboards — with real datasets and a portfolio project.",
    level: "Beginner to intermediate",
    prerequisites: "No programming required to start. Basic maths is helpful.",
    audience: [
      "Graduates targeting analyst and data science roles",
      "Working professionals who handle data in Excel",
      "Engineers moving into analytics",
    ],
    outcomes: [
      "Clean and analyse datasets with Python and SQL",
      "Apply statistics to draw sound conclusions",
      "Build and evaluate predictive models",
      "Communicate findings with dashboards and reports",
    ],
    tools: ["Python", "Pandas & NumPy", "SQL", "scikit-learn", "Matplotlib / Seaborn", "Power BI"],
    modules: [
      { title: "Python & SQL for data", topics: ["Python essentials", "SQL queries and joins", "Working with files and APIs"] },
      { title: "Data wrangling & EDA", topics: ["Cleaning and transforming data", "Exploratory analysis", "Visual storytelling"] },
      { title: "Statistics", topics: ["Probability basics", "Hypothesis testing", "Correlation vs causation"] },
      { title: "Machine learning", topics: ["Regression and classification", "Model validation", "Feature engineering"] },
      { title: "Business intelligence", topics: ["Dashboard design", "KPIs and reporting", "Presenting insights"] },
      { title: "Capstone project", topics: ["End-to-end analysis on a real dataset", "Portfolio write-up"] },
    ],
    projects: ["Sales analysis with a Power BI dashboard", "Customer churn prediction", "Capstone data science project"],
    roles: ["Data Analyst", "Junior Data Scientist", "Business Intelligence Analyst"],
    seo: {
      title: "Data Science Course in Chennai — Python, ML & Power BI",
      description:
        "Learn Python, SQL, statistics, machine learning and Power BI in a project-based data science course in Chennai. 2–3 months, online and offline.",
      keywords: ["data science course Chennai", "data analytics course Chennai", "python data science training", "power bi course Chennai"],
    },
  },
  {
    slug: "data-engineering",
    category: "software-ai",
    title: "Data Engineering",
    tagline: "Build the pipelines and warehouses that analytics and AI depend on.",
    summary:
      "Learn to design reliable data pipelines — advanced SQL, data modelling, ETL/ELT orchestration, distributed processing and cloud data warehousing.",
    level: "Intermediate (SQL and Python basics expected)",
    prerequisites: "Basic SQL and Python.",
    audience: [
      "Developers and analysts moving into data engineering",
      "Graduates targeting data platform roles",
      "BI professionals who want to own the pipeline",
    ],
    outcomes: [
      "Model data for analytics and warehouses",
      "Build and schedule batch ETL/ELT pipelines",
      "Process large datasets with PySpark",
      "Work with a cloud data warehouse",
    ],
    tools: ["SQL", "Python", "Apache Airflow", "PySpark", "Google BigQuery", "Kafka (introduction)", "Git"],
    modules: [
      { title: "Advanced SQL & modelling", topics: ["Window functions and CTEs", "Dimensional modelling", "Data quality"] },
      { title: "Python for pipelines", topics: ["Extracting from APIs and files", "Testing and logging", "Packaging jobs"] },
      { title: "Orchestration", topics: ["Airflow DAGs", "Scheduling and retries", "Monitoring pipelines"] },
      { title: "Distributed processing", topics: ["Spark architecture", "PySpark transformations", "Partitioning and performance"] },
      { title: "Cloud warehousing", topics: ["BigQuery fundamentals", "Cost and performance basics", "Access control"] },
      { title: "Streaming & capstone", topics: ["Kafka introduction", "End-to-end pipeline project"] },
    ],
    projects: ["Scheduled ETL pipeline into a warehouse", "PySpark processing job on a large dataset", "Capstone data platform"],
    roles: ["Data Engineer", "Analytics Engineer", "ETL Developer"],
    seo: {
      title: "Data Engineering Course in Chennai — SQL, Airflow, Spark & BigQuery",
      description:
        "Learn SQL, Airflow, PySpark and BigQuery to build production data pipelines in a 2–3 month data engineering course in Chennai. Online and offline.",
      keywords: ["data engineering course Chennai", "apache airflow training", "pyspark course", "bigquery training"],
    },
  },
  {
    slug: "cloud-engineering",
    category: "software-ai",
    title: "Cloud Engineering",
    tagline: "Deploy, secure and operate applications in the cloud.",
    summary:
      "Learn cloud and DevOps fundamentals on Google Cloud — networking, containers, Kubernetes, infrastructure as code, CI/CD, monitoring and security.",
    level: "Beginner to intermediate",
    prerequisites: "Basic familiarity with computers; programming knowledge helps but is not required.",
    audience: [
      "Graduates targeting cloud and DevOps roles",
      "Support and system administrators upskilling",
      "Developers who want to deploy their own apps",
    ],
    outcomes: [
      "Design and deploy applications on Google Cloud",
      "Containerise apps with Docker and run them on Kubernetes",
      "Automate infrastructure with Terraform",
      "Set up CI/CD pipelines and monitoring",
    ],
    tools: ["Google Cloud Platform", "Linux", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    modules: [
      { title: "Linux & networking", topics: ["Command line and shell scripting", "Networking fundamentals", "SSH and security basics"] },
      { title: "Cloud fundamentals", topics: ["Compute, storage and networking on GCP", "IAM and billing controls", "Cloud architecture concepts (AWS/Azure overview)"] },
      { title: "Containers", topics: ["Docker images and registries", "Docker Compose", "Container security basics"] },
      { title: "Kubernetes", topics: ["Pods, deployments, services", "Config and secrets", "Scaling basics"] },
      { title: "Automation", topics: ["Terraform", "CI/CD with GitHub Actions", "Release strategies"] },
      { title: "Operations & capstone", topics: ["Monitoring and logging", "Cost optimisation", "Capstone deployment project"] },
    ],
    projects: ["Containerised app deployed on GCP", "Terraform-managed environment", "CI/CD pipeline from commit to production"],
    roles: ["Cloud Engineer", "DevOps Engineer (entry level)", "Site Reliability Trainee"],
    seo: {
      title: "Cloud Engineering Course in Chennai — GCP, Docker, Kubernetes & Terraform",
      description:
        "Learn Google Cloud, Docker, Kubernetes, Terraform and CI/CD in a hands-on cloud engineering course in Chennai. 2–3 months, online and offline.",
      keywords: ["cloud engineering course Chennai", "devops course Chennai", "kubernetes training", "GCP training Chennai"],
    },
  },

  /* ───────────── CAD, CAM & Civil Design ───────────── */
  {
    slug: "autocad",
    category: "design-engineering",
    title: "AutoCAD",
    tagline: "Professional 2D drafting and 3D basics for engineering drawings.",
    summary:
      "Learn AutoCAD the way offices use it — drawing setup, precise drafting, layers, dimensioning, blocks, layouts and plotting — with a complete drawing set as your project.",
    level: "Beginner",
    prerequisites: "None. Suitable for diploma and degree students and working professionals.",
    audience: [
      "Civil, mechanical and architecture students",
      "Draftsman and site-engineer aspirants",
      "Professionals moving from manual drafting to CAD",
    ],
    outcomes: [
      "Create accurate 2D drawings to standards",
      "Manage layers, blocks and annotation efficiently",
      "Prepare layouts and plot print-ready drawings",
      "Build basic 3D models",
    ],
    tools: ["AutoCAD", "Layouts & plotting", "Blocks & attributes"],
    modules: [
      { title: "Interface & setup", topics: ["Workspace, units and templates", "Coordinate systems", "Object snaps and tracking"] },
      { title: "Drafting & editing", topics: ["Drawing commands", "Modify commands", "Precision techniques"] },
      { title: "Layers & properties", topics: ["Layer standards", "Linetypes and lineweights", "Properties management"] },
      { title: "Annotation", topics: ["Text and multileaders", "Dimension styles", "Hatching and tables"] },
      { title: "Blocks & references", topics: ["Blocks and dynamic blocks", "External references", "Attributes"] },
      { title: "Layouts, plotting & 3D", topics: ["Viewports and plot styles", "PDF output", "3D modelling basics"] },
    ],
    projects: ["Floor plan with dimensions and annotation", "Mechanical part drawing", "Complete drawing set with layouts"],
    roles: ["CAD Draftsman", "Design Draftsman", "CAD Technician"],
    seo: {
      title: "AutoCAD Course in Chennai — Online & Offline Training",
      description:
        "Learn AutoCAD 2D drafting, dimensioning, layouts and 3D basics in a hands-on 2–3 month AutoCAD course in Chennai. Weekday and weekend batches.",
      keywords: ["AutoCAD course Chennai", "AutoCAD training Chennai", "autocad online course", "CAD drafting course"],
    },
  },
  {
    slug: "sketchup",
    category: "design-engineering",
    title: "SketchUp for Civil & Architecture",
    tagline: "Fast 3D modelling and presentation for buildings and interiors.",
    summary:
      "Model buildings and interiors in SketchUp, apply materials, set up scenes and create presentation sheets — a practical skill for architecture and construction teams.",
    level: "Beginner",
    prerequisites: "None. Basic drawing understanding is helpful.",
    audience: [
      "Civil engineering and architecture students",
      "Interior design and construction professionals",
      "Anyone who needs quick 3D visualisation",
    ],
    outcomes: [
      "Model buildings and interiors accurately",
      "Use components, groups and tags to organise projects",
      "Apply materials and set up scenes and styles",
      "Produce presentation-ready views and drawings",
    ],
    tools: ["SketchUp", "LayOut", "Extensions & component libraries", "Rendering plugin (as available)"],
    modules: [
      { title: "Interface & modelling basics", topics: ["Navigation and tools", "Drawing from plans", "Push/pull and precision"] },
      { title: "Organising models", topics: ["Groups and components", "Tags and scenes", "Importing CAD plans"] },
      { title: "Architectural modelling", topics: ["Walls, openings, roofs and stairs", "Site and terrain", "Furniture and fixtures"] },
      { title: "Materials & styles", topics: ["Materials and textures", "Lighting and shadows", "Styles and scenes"] },
      { title: "Presentation", topics: ["LayOut sheets", "Exporting images and walkthroughs", "Client presentation tips"] },
      { title: "Project", topics: ["Model a residential building from plans", "Review and presentation"] },
    ],
    projects: ["Residential building model from a CAD plan", "Interior room with materials", "Presentation sheet set"],
    roles: ["3D Visualiser", "Architectural Technician", "Interior Visualiser"],
    seo: {
      title: "SketchUp Course in Chennai for Civil & Architecture",
      description:
        "Learn SketchUp 3D modelling for buildings and interiors in a practical 2–3 month course in Chennai. Online and offline, weekday and weekend batches.",
      keywords: ["SketchUp course Chennai", "SketchUp training civil", "architecture 3D modelling course", "interior visualisation course"],
    },
  },
  {
    slug: "revit",
    category: "design-engineering",
    title: "Revit (BIM)",
    tagline: "Building Information Modelling for architecture and structure.",
    summary:
      "Learn Revit workflows used on BIM projects — modelling, families, views and sheets, schedules and quantities, and collaboration.",
    level: "Beginner to intermediate",
    prerequisites: "Basic knowledge of building drawings. AutoCAD helps but is not required.",
    audience: [
      "Civil and architecture graduates",
      "Draftsmen moving to BIM",
      "Site and design engineers working with BIM teams",
    ],
    outcomes: [
      "Build intelligent building models in Revit",
      "Create and modify families",
      "Produce coordinated plans, sections and schedules",
      "Work with linked models and worksets",
    ],
    tools: ["Autodesk Revit", "Families & schedules", "Worksharing basics"],
    modules: [
      { title: "BIM & interface", topics: ["BIM concepts", "Project setup, levels and grids", "Templates and settings"] },
      { title: "Architectural modelling", topics: ["Walls, floors, roofs", "Doors, windows, stairs", "Curtain walls"] },
      { title: "Structural basics", topics: ["Columns, beams, foundations", "Structural grids", "Coordination with architecture"] },
      { title: "Families", topics: ["Loadable families", "Parameters", "Family libraries"] },
      { title: "Documentation", topics: ["Views, sections and sheets", "Annotation and tags", "Schedules and quantities"] },
      { title: "Collaboration & project", topics: ["Links and worksets", "Model checking", "Residential building BIM project"] },
    ],
    projects: ["Residential BIM model", "Custom family set", "Sheet set with schedules"],
    roles: ["BIM Modeller", "Revit Technician", "Architectural Draftsman"],
    seo: {
      title: "Revit Course in Chennai — BIM Training for Civil & Architecture",
      description:
        "Learn Revit and BIM workflows — modelling, families, sheets and schedules — in a 2–3 month Revit course in Chennai. Online and offline batches.",
      keywords: ["Revit course Chennai", "BIM training Chennai", "revit architecture course", "revit online training"],
    },
  },
  {
    slug: "solidworks",
    category: "design-engineering",
    title: "SolidWorks",
    tagline: "3D part modelling, assemblies and drawings for mechanical design.",
    summary:
      "Learn parametric 3D design in SolidWorks — sketching, parts, assemblies, drawings, sheet metal and weldments, with an introduction to GD&T and simulation.",
    level: "Beginner to intermediate",
    prerequisites: "None. Basic engineering drawing knowledge helps.",
    audience: [
      "Mechanical and production engineering students",
      "Design engineer aspirants",
      "Working professionals moving to 3D CAD",
    ],
    outcomes: [
      "Create fully defined parametric sketches and parts",
      "Build and manage assemblies",
      "Produce manufacturing drawings with GD&T basics",
      "Design sheet metal and weldment parts",
    ],
    tools: ["SolidWorks", "Sheet metal & weldments", "SolidWorks Simulation (intro)"],
    modules: [
      { title: "Sketching", topics: ["Relations and dimensions", "Fully defined sketches", "Design intent"] },
      { title: "Part modelling", topics: ["Extrude, revolve, sweep, loft", "Features and patterns", "Configurations"] },
      { title: "Assemblies", topics: ["Mates", "Motion and interference checks", "Exploded views"] },
      { title: "Drawings", topics: ["Views and sections", "Dimensioning and GD&T basics", "Bill of materials"] },
      { title: "Sheet metal & weldments", topics: ["Sheet metal features", "Flat patterns", "Weldment structures"] },
      { title: "Analysis & project", topics: ["Introduction to simulation", "Design a multi-part product"] },
    ],
    projects: ["Mechanical part set with drawings", "Multi-part assembly with BOM", "Sheet metal enclosure"],
    roles: ["CAD Design Engineer", "Mechanical Design Trainee", "Product Design Engineer"],
    seo: {
      title: "SolidWorks Course in Chennai — 3D CAD Training",
      description:
        "Learn SolidWorks part modelling, assemblies, drawings and sheet metal in a hands-on 2–3 month course in Chennai. Online and offline batches.",
      keywords: ["SolidWorks course Chennai", "SolidWorks training Chennai", "3D CAD course", "mechanical design course"],
    },
  },
  {
    slug: "catia",
    category: "design-engineering",
    title: "CATIA",
    tagline: "Advanced 3D design for automotive and aerospace workflows.",
    summary:
      "Learn CATIA for product design — sketcher, part and assembly design, drafting, sheet metal and surface modelling, with an introduction to digital mock-up.",
    level: "Intermediate",
    prerequisites: "Basic knowledge of engineering drawing. Prior 3D CAD experience helps.",
    audience: [
      "Mechanical, automobile and aerospace students",
      "Design engineers moving to CATIA",
      "Professionals targeting OEM and tier-1 design roles",
    ],
    outcomes: [
      "Create parametric parts and assemblies in CATIA",
      "Produce production-ready drawings",
      "Model surfaces for complex shapes",
      "Understand digital mock-up and design review",
    ],
    tools: ["CATIA", "Part & Assembly Design", "Generative Shape Design", "Drafting"],
    modules: [
      { title: "Sketcher & part design", topics: ["Constraints and sketches", "Pad, pocket, shaft, groove", "Patterns and features"] },
      { title: "Assembly design", topics: ["Constraints", "Product structure", "Interference checks"] },
      { title: "Drafting", topics: ["Views and sections", "Dimensioning", "Drawing standards"] },
      { title: "Sheet metal", topics: ["Walls, bends, flanges", "Unfolding", "Design rules"] },
      { title: "Surface modelling", topics: ["Wireframe and surfaces", "Trim, blend, fill", "Surface to solid"] },
      { title: "DMU & project", topics: ["Digital mock-up basics", "Design review", "Product design project"] },
    ],
    projects: ["Parametric part library", "Assembly with drawings", "Surface-modelled consumer product"],
    roles: ["Design Engineer", "CATIA Designer", "Automotive Design Trainee"],
    seo: {
      title: "CATIA Course in Chennai — Product & Surface Design Training",
      description:
        "Learn CATIA part design, assemblies, drafting, sheet metal and surface modelling in a 2–3 month CATIA course in Chennai. Online and offline.",
      keywords: ["CATIA course Chennai", "CATIA training Chennai", "catia surface design", "automotive design course"],
    },
  },
  {
    slug: "cad-cam",
    category: "design-engineering",
    title: "CAD/CAM & CNC Programming",
    tagline: "Go from 3D model to machined part with toolpaths and G-code.",
    summary:
      "Learn how a design becomes a manufactured part — CNC fundamentals, G-code and M-code, CAM toolpath strategies for milling and turning, post-processing and simulation.",
    level: "Beginner to intermediate",
    prerequisites: "Basic engineering drawing and manufacturing awareness. CAD knowledge helps.",
    audience: [
      "Mechanical and production engineering students",
      "Diploma holders targeting CNC programming roles",
      "Machinists and operators moving into programming",
    ],
    outcomes: [
      "Read drawings and plan machining operations",
      "Write and edit G-code and M-code",
      "Generate and verify CAM toolpaths for milling and turning",
      "Select tools, speeds and feeds sensibly",
    ],
    tools: ["CAM toolpath generation", "G-code / M-code", "CNC simulation & verification", "Post-processors"],
    modules: [
      { title: "Manufacturing & CNC basics", topics: ["Machine types and axes", "Work coordinate systems", "Tools, holders and workholding"] },
      { title: "Process planning", topics: ["Reading manufacturing drawings", "Operation sequencing", "Speeds, feeds and tool selection"] },
      { title: "G-code programming", topics: ["Milling and turning programs", "Canned cycles", "Editing and debugging programs"] },
      { title: "CAM toolpaths", topics: ["2D and 3D milling strategies", "Turning operations", "Stock and fixture setup"] },
      { title: "Post-processing & simulation", topics: ["Post-processors", "Collision and cut simulation", "Program proving"] },
      { title: "Project", topics: ["Plan, program and simulate a complete part", "Cycle-time estimate and review"] },
    ],
    projects: ["Milled part from model to verified G-code", "Turned component program", "Capstone: complete process plan for a part"],
    roles: ["CNC Programmer", "CAM Engineer (entry level)", "Manufacturing Engineer Trainee"],
    seo: {
      title: "CAD/CAM & CNC Programming Course in Chennai",
      description:
        "Learn CNC fundamentals, G-code, CAM toolpaths and simulation in a hands-on 2–3 month CAD/CAM course in Chennai. Online and offline batches.",
      keywords: ["CAD CAM course Chennai", "CNC programming course Chennai", "G-code training", "CAM training"],
    },
  },
].map((c) => ({ updated: UPDATED, ...c }));

export function getAllCourses() {
  return courses;
}

/** Slim list for client components so full syllabi are not shipped to the browser. */
export function getCourseOptions() {
  return courses.map(({ slug, title }) => ({ slug, title }));
}

/** Slim card data for the filterable catalog. */
export function getCourseCards() {
  return courses.map((c) => ({
    slug: c.slug,
    category: c.category,
    title: c.title,
    tagline: c.tagline,
    summary: c.summary,
    tools: c.tools,
    roles: c.roles,
  }));
}

export function getAllCourseSlugs() {
  return courses.map((c) => c.slug);
}

export function getCourseBySlug(slug) {
  return courses.find((c) => c.slug === slug) || null;
}

const COURSE_LABS_COPY = {
  "data-engineering":
    "Labs use your own free-tier cloud account (AWS/Azure/GCP), set up with guidance in class. No real client or production systems are used.",
  "cloud-engineering":
    "Labs use your own free-tier cloud account (AWS/Azure/GCP), set up with guidance in class. No real client or production systems are used.",
  "ai-engineer":
    "Labs use public datasets (such as Kaggle or UCI) and your own API access where a tool requires it. No real client data is used.",
  "ai-full-stack-development":
    "Labs use public datasets (such as Kaggle or UCI) and your own API access where a tool requires it. No real client data is used.",
  "data-science":
    "Labs use public datasets (such as Kaggle or UCI) and your own API access where a tool requires it. No real client data is used.",
};

export function getHowLabsWork(slug) {
  return COURSE_LABS_COPY[slug] || null;
}

export function getCoursesByCategory(categoryId) {
  return courses.filter((c) => c.category === categoryId);
}

export function getRelatedCourses(slug, limit = 3) {
  const current = getCourseBySlug(slug);
  if (!current) return [];
  const same = courses.filter((c) => c.slug !== slug && c.category === current.category);
  const other = courses.filter((c) => c.slug !== slug && c.category !== current.category);
  return [...same, ...other].slice(0, limit);
}
