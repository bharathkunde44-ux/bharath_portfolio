export const PERSONAL_INFO = {
  name: "BHARATH KUNDE",
  firstName: "BHARATH",
  lastName: "KUNDE",
  title: "GENERATIVE AI ENGINEER & FULL-STACK DEVELOPER",
  headline: "BUILDING INTELLIGENT SYSTEMS. AUTOMATING THE REAL WORLD.",
  subDescription: "I'm Bharath Kunde, a developer focused on Generative AI, intelligent automation and full-stack engineering. I build practical systems that turn complex problems into useful products.",
  shortIntro: "I'm Bharath Kunde, a developer focused on Generative AI, intelligent automation and full-stack engineering. I build practical systems that turn complex problems into useful products.",
  fullIntro: [
    "I'm Bharath Kunde, a developer exploring the intersection of artificial intelligence, software engineering and automation.",
    "I enjoy turning ambitious ideas into working products, building AI-powered systems and experimenting with new technologies."
  ],
  engineeringStory: [
    "My focus centers on practical Generative AI and intelligent automation: engineering systems that combine language models, browser automation, and deterministic backend pipelines.",
    "Rather than treating AI as a mere chatbot interface, I design autonomous workflows where agents monitor real-world state, parse unstructured information, trigger verification checks, and assist humans in closing the loop.",
    "With a strong foundation in Computer Science & AIML, I write maintainable JavaScript and Python, craft high-performance React frontends, and build reliable Node/Express backends backed by relational and document databases."
  ],
  location: "Hyderabad, Telangana, India",
  coordinates: "17.3850° N, 78.4867° E",
  timezone: "IST (UTC +5:30)",
  availability: "AVAILABLE FOR GEN AI INTERNSHIPS & ROLES",
  email: "bharathkunde44@gmail.com",
  github: "https://github.com/bharathkunde44-ux",
  githubRepo: "https://github.com/bharathkunde44-ux/bharath_portfolio",
  linkedin: "https://linkedin.com/in/bharath-kunde-a95334377",
  resumeUrl: "/Bharath_Kunde_Resume.pdf",
};

export const SELECTED_WORKS = [
  {
    id: "01",
    title: "ERP Automation Agent",
    category: "AUTONOMOUS AI SYSTEM",
    layout: "featured",
    status: "LOCAL DAEMON // ACTIVE",
    description: "An intelligent ERP automation system designed to monitor assignments, track deadlines, process assessment files and support approval-based workflows.",
    tech: ["Node.js", "Playwright", "Groq SDK", "Express", "SQLite", "Nodemailer", "WhatsApp API", "Telegram Bot API"],
    highlights: [
      "Persistent Playwright browser automation monitoring university ERP deadlines",
      "Deep local PDF & DOCX extraction with Groq tool-calling subject matching",
      "Human-in-the-loop approval gate prior to submission workflows"
    ],
    image: "/images/projects/erp-agent.webp",
    imageAlt: "ERP Automation Agent running Playwright portal inspection and highlighting pending lab report assessment",
    github: "https://github.com/bharathkunde44-ux/ERP_AGENT",
    availabilityLabel: "LOCAL DAEMON"
  },
  {
    id: "02",
    title: "StudyAI",
    category: "AI-POWERED APPLICATION",
    layout: "medium",
    status: "LIVE // PRODUCTION",
    description: "A multi-API AI-powered study platform designed to assist students through intelligent learning tools.",
    tech: ["React", "Vite", "TypeScript", "Express", "Supabase", "Gemini API", "Groq API", "Three.js", "pdfjs-dist"],
    highlights: [
      "Modular task router balancing Gemini & Groq inference providers",
      "Dual learning modes, PDF document analysis & interactive quizzes"
    ],
    image: "/images/projects/studyai.webp",
    imageAlt: "StudyAI workspace featuring dual Friendly and Academic AI modes and study material navigation",
    demo: "https://study-ai-nine-chi.vercel.app/",
    github: "https://github.com/bharathkunde44-ux/study_ai",
    githubLabel: "FRONTEND REPO",
    githubSecondary: "https://github.com/bharathkunde44-ux/study_ai_backend",
    githubSecondaryLabel: "BACKEND REPO"
  },
  {
    id: "03",
    title: "KarigarX",
    category: "MULTIMODAL AI PRODUCT",
    layout: "medium",
    status: "SIH PROTOTYPE // LOCAL BUILD",
    description: "An AI-powered market linkage and multimodal cataloging platform designed to support Indian artisans.",
    tech: ["React", "TypeScript", "Vite", "Node.js", "Express", "Prisma", "SQLite", "Sharp", "Zod"],
    highlights: [
      "Voice-assisted catalog creation with translations in 5+ Indian languages",
      "Sharp image quality audit, enhancement pipeline & fair-price estimator"
    ],
    image: "/images/projects/karigarx.webp",
    imageAlt: "KarigarX artisan market linkage landing page highlighting direct fair-wage settlements and multilingual catalog support",
    availabilityLabel: "LOCAL PROTOTYPE"
  },
  {
    id: "04",
    title: "SecureVision",
    category: "FULL-STACK WEB APPLICATION",
    layout: "wide",
    status: "LIVE // PRODUCTION",
    subtitle: "Deployed for Vishwa Technologies",
    description: "A CCTV service booking and management platform with customer-facing and administrative functionality.",
    tech: ["React", "Vite", "Tailwind CSS", "Express", "MySQL", "JWT", "Nodemailer", "Recharts"],
    highlights: [
      "Multi-step CCTV service booking, maintenance ticketing & instant quotes",
      "Dedicated JWT-protected Admin Portal with booking pipeline & analytics",
      "MySQL relational backend with Nodemailer alerts & API rate limiting"
    ],
    image: "/images/projects/securevision.webp",
    imageAlt: "SecureVision CCTV booking and live security monitoring interface deployed at Vishwa Technologies",
    github: "https://github.com/bharathkunde44-ux/vishwa-technologies",
    demo: "https://vishwa-technologies.onrender.com",
    exploreUrl: "https://vishwa-technologies-admin.onrender.com",
    exploreLabel: "ADMIN PORTAL"
  }
];

export const PROJECTS = [
  {
    id: "01",
    title: "ERP Automation Agent",
    tagline: "Autonomous Browser Agent & Assignment Workflow Engine",
    category: "FLAGSHIP // AUTONOMOUS AI AGENT",
    isFlagship: true,
    description: "An intelligent ERP automation system engineered to monitor institutional college assignment portals, analyze local PDF/DOCX documents, dispatch Email and WhatsApp deadline alerts, and support approval-based submission workflows.",
    tech: ["Node.js", "Playwright", "Groq SDK", "Express", "SQLite", "Nodemailer", "WhatsApp API", "Telegram Bot API"],
    image: "/images/projects/erp-agent.webp",
    featuredInStudio: true,
    highlights: [
      "Headless browser automation via Playwright monitoring assignment deadlines with persistent session state",
      "Multi-channel deadline notifications dispatched via Nodemailer, WhatsApp API & Telegram fallback",
      "Human-in-the-loop approval gate ensuring strict user authorization before submission actions",
      "Document ingestion pipeline parsing .pdf and .docx assessment files via pdf-parse and Mammoth"
    ],
    github: "https://github.com/bharathkunde44-ux/ERP_AGENT",
    demo: null,
    caseStudy: {
      overview: "College ERP portals frequently suffer from confusing user interfaces, multi-step navigation, and no push notifications for looming assignment deadlines. The ERP Automation Agent was built as an autonomous background daemon that logs into the portal deterministically, parses assignment schedules with AI, and notifies the student well in advance with clear action items.",
      problem: "Students frequently miss deadlines or spend hours manually checking disparate course dashboards. Standard calendar apps cannot automatically parse unstructured course assessment files or track portal submission statuses.",
      architecture: "A scheduled cron worker triggers a headless browser instance using Playwright and Puppeteer. The worker executes an authenticated session with persistent storage, scrapes active course modules, and extracts assignment metadata and PDF briefs. The extracted content is evaluated via LLM APIs to generate concise action summaries, and notifications are broadcasted through WhatsApp Webhooks, Email, and a resilient Telegram fallback channel.",
      keyDecisions: [
        "Chose Playwright over raw HTTP scraping to navigate complex JavaScript-rendered Single Page Application (SPA) ERP portals with dynamic session tokens.",
        "Implemented human-in-the-loop confirmation gates: The agent gathers materials and notifies, but never submits without explicit student approval.",
        "Multi-tiered notification fallback: If WhatsApp delivery encounters rate limits or offline state, the daemon instantly routes to Telegram and Email."
      ],
      challenges: "Handling transient ERP network timeouts, dynamic modal dialogs, and preserving authenticated session state across daily cron execution cycles.",
      solutions: "Engineered resilient DOM retry heuristics using text matching and bounding rect verification, combined with encrypted local cookie cache storage.",
      futureImprovements: "Bi-directional chat interaction allowing students to query assignment status directly from WhatsApp or Telegram, and automated draft code synthesis."
    }
  },
  {
    id: "02",
    title: "StudyAI",
    tagline: "Multi-API AI-Powered Study Platform",
    category: "GENERATIVE AI PLATFORM",
    isFlagship: false,
    description: "A comprehensive AI study ecosystem integrating hot-swappable model provider architectures across Gemini and Groq for interactive concept explanation, document summarization, PDF learning workflows, and speech-to-text assistance.",
    tech: ["React", "Vite", "TypeScript", "Express", "Supabase", "Gemini API", "Groq API", "Three.js", "pdfjs-dist"],
    image: "/images/projects/studyai.webp",
    featuredInStudio: true,
    highlights: [
      "Multi-provider LLM gateway leveraging Google Gemini and high-throughput Groq inference",
      "Document learning pipeline enabling students to query syllabus PDFs and extract structured study notes",
      "Interactive voice interface supporting speech-to-text query input and audible synthesized responses"
    ],
    github: "https://github.com/bharathkunde44-ux/study_ai",
    demo: "https://study-ai-nine-chi.vercel.app/",
    caseStudy: {
      overview: "StudyAI addresses the friction of switching between multiple fragmented AI tools by combining document question-answering, multi-provider model generation, and audio interaction into a focused, unified student study console.",
      problem: "Generic chatbots lack document grounding, frequently hallucinate course details, and restrict users to single provider rate limits and latencies.",
      architecture: "Built with a React 19 frontend and an Express proxy backend that manages model routing between Google Gemini for complex reasoning and Groq for ultra-low-latency explanations. Syllabus and textbook PDFs are chunked client-side and submitted with semantic context for grounded answers.",
      keyDecisions: [
        "Implemented hot-swappable model selection between Groq (sub-second responses) and Gemini (deep multimodal comprehension).",
        "Streamed responses via Server-Sent Events (SSE) to ensure immediate visual feedback for students during long study sessions."
      ],
      challenges: "Managing token limits when uploading lengthy textbook chapters and maintaining high rendering performance during fast token streaming.",
      solutions: "Implemented chunked text parsing with sliding window context and virtualized markdown rendering.",
      futureImprovements: "Vector database integration (ChromaDB / Pinecone) for persistent multi-semester notebook memory."
    }
  },
  {
    id: "03",
    title: "KarigarX",
    tagline: "AI Market Linkage & Multimodal Cataloging for Artisans",
    category: "MULTIMODAL AI & SOCIAL IMPACT",
    isFlagship: false,
    description: "An AI-powered market linkage and multimodal cataloging platform created for Indian artisans. Translates raw craft imagery into localized catalog metadata, fair-pricing guidance, and direct buyer discovery channels.",
    tech: ["React", "TypeScript", "Vite", "Node.js", "Express", "Prisma", "SQLite", "Sharp", "Zod"],
    image: "/images/projects/karigarx.webp",
    featuredInStudio: false,
    highlights: [
      "Multimodal image analysis extracting craft categories, material textures, and artisan techniques",
      "Automated multilingual translation generating product descriptions in regional Indian languages and English",
      "Fair-value pricing estimator based on material inputs and verified craftsmanship hours"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#",
    caseStudy: {
      overview: "KarigarX was built to empower traditional Indian craftspeople who possess extraordinary handiwork skills but face digital barriers when writing e-commerce product titles, pricing their items, and listing on national markets.",
      problem: "Artisans lose up to 60% of their product margins to intermediaries because creating structured digital product catalogs with English descriptions and professional photography is out of reach.",
      architecture: "Artisans snap a photo of their craft via a mobile-optimized web interface. The Python backend processes the image through computer vision feature extractors and LLMs to recognize weave types, materials, and handicraft origins, generating localized descriptions in Hindi, Telugu, and English.",
      keyDecisions: [
        "Prioritized zero-text audio and visual interfaces for non-English speaking rural artisans.",
        "Built-in fair pricing guidelines derived from regional craft cluster datasets to protect artisans against underbidding."
      ],
      challenges: "Diverse regional lighting conditions and varied smartphone cameras distorting craft color and texture recognition.",
      solutions: "Normalized color balancing and contrast pre-processing pipelines prior to visual feature extraction.",
      futureImprovements: "Direct WhatsApp business catalog exporter and voice-guided inventory onboarding."
    }
  },
  {
    id: "04",
    title: "AEGIS",
    tagline: "Autonomous AI Engineering Operating System",
    category: "AI SYSTEM / AUTONOMOUS OS",
    isFlagship: false,
    description: "Multi-agent autonomous engineering operating system that takes high-level software requirements, synthesizes code, iteratively debugs errors, and runs automated sandbox verification.",
    tech: ["Python", "FastAPI", "Multi-Agent DAG", "AST Parser", "Sandbox Runtime", "OpenRouter"],
    image: "/images/projects/aegis.png",
    featuredInStudio: true,
    highlights: [
      "Dependency DAG planning with autonomous error recovery and self-healing loops",
      "Isolated code execution sandbox with real-time test telemetry and output assertion",
      "Multi-agent supervisor pattern with automated rollback safeguards"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#",
    caseStudy: {
      overview: "AEGIS explores autonomous cognitive execution by decomposing user specifications into directed acyclic dependency graphs (DAG), assigning subtasks to specialized code agents, and validating outputs in isolated execution sandboxes.",
      problem: "Monolithic LLM code prompts frequently fail when building multi-file projects due to lost context and inability to verify runtime behavior.",
      architecture: "Supervisor agent creates an execution plan, delegates code authoring to specialized coder agents, and feeds errors back into a debugger loop until test suites pass.",
      keyDecisions: ["Isolated process sandboxing with timeout guards to prevent runaway loops."],
      challenges: "Recursive debugging loops getting stuck in local code minima.",
      solutions: "Maximum iteration limits and differential AST diffing to detect cycling code edits.",
      futureImprovements: "Support for automated git worktree branching and multi-container docker environments."
    }
  },
  {
    id: "05",
    title: "OpenClaw",
    tagline: "Autonomous AI Agents & Tool-Based Workflows",
    category: "AGENTIC TOOL RUNTIME",
    isFlagship: false,
    description: "High-performance autonomous tool runtime executing multi-step developer workflows with self-correcting error recovery, sandbox isolation, and dynamic tool schema generation.",
    tech: ["Python", "ReAct Loops", "Tool Orchestration", "REST APIs", "Vector Memory", "FastAPI"],
    image: "/images/projects/openclaw.png",
    featuredInStudio: true,
    highlights: [
      "Dynamic tool reflection and runtime parameter validation",
      "Parallel task fan-out and aggregation pipeline",
      "Streamed execution telemetry with human-in-the-loop pause gates"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#",
    caseStudy: {
      overview: "OpenClaw provides a lightweight runtime for executing ReAct agent loops where LLMs reason about what external tools to invoke, execute them safely, and interpret the returned payload.",
      problem: "Connecting LLMs to real-world APIs usually involves fragile hardcoded prompts and unhandled schema validation failures.",
      architecture: "Python FastAPI server with dynamic JSON Schema reflection, stateful memory buffers, and sandboxed subprocess execution.",
      keyDecisions: ["Strict JSON schema validation on every tool call before execution."],
      challenges: "Handling unexpected tool output formats and model hallucination of parameters.",
      solutions: "Added Pydantic validation interceptors that return descriptive error hints back to the agent.",
      futureImprovements: "Persistent SQLite tool call audit logging and distributed task queuing."
    }
  },
  {
    id: "06",
    title: "Vishwa Technologies",
    tagline: "Business Website & Administration Platform",
    category: "ENTERPRISE WEB & ADMIN",
    isFlagship: false,
    description: "Corporate presence and client administration portal for a security surveillance company, featuring real-time project portfolios, booking dispatch, and management workflows.",
    tech: ["React", "Node.js", "Express", "REST APIs", "Tailwind CSS", "Admin Dashboard"],
    image: "/images/projects/securevision.webp",
    featuredInStudio: false,
    highlights: [
      "Corporate service showcase with sector-specific case studies",
      "Role-based administrative control pane for quote approvals",
      "Automated lead capture with instant email notification webhooks"
    ],
    github: "https://github.com/bharathkunde44-ux/vishwa-technologies",
    demo: "https://vishwa-technologies.onrender.com",
    caseStudy: {
      overview: "Commercial client portal built for Vishwa Technologies to modernize their customer booking pipeline, display security camera installation tiers, and streamline administrative lead management.",
      problem: "Customer inquiries were previously tracked in manual spreadsheets with high drop-off rates and delayed response times.",
      architecture: "Responsive React frontend with Tailwind CSS, communicating with an Express REST API backend and automated email notifications.",
      keyDecisions: ["Lightweight single-page architecture optimized for fast mobile loading on 4G networks."],
      challenges: "Ensuring instant responsiveness on customer inquiry forms while protecting endpoints from spam.",
      solutions: "Integrated honeypot form fields, rate-limiting middleware, and email webhook validation.",
      futureImprovements: "Customer order status portal with SMS dispatch alerts."
    }
  },
  {
    id: "07",
    title: "Smart CCTV Booking",
    tagline: "Full-Stack CCTV Installation Booking Platform",
    category: "FULL-STACK PLATFORM",
    isFlagship: false,
    description: "End-to-end installation consultation and commercial hardware booking engine with tiered surveillance packages, instant quote estimation, and automated field engineer assignment.",
    tech: ["Node.js", "Express", "React", "PostgreSQL", "Tailwind CSS", "Geolocation"],
    image: "/images/projects/cctv.png",
    featuredInStudio: false,
    highlights: [
      "Interactive multi-camera placement and coverage estimator",
      "Real-time calendar slot reservation with field tech routing",
      "Secure payment processing and automated invoicing pipeline"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#",
    caseStudy: {
      overview: "A specialized full-stack booking system designed for surveillance hardware installation, calculating camera quantity requirements, wire distances, and field technician dispatch times.",
      problem: "Estimating surveillance hardware costs typically requires time-consuming in-person site visits before quoting.",
      architecture: "React interface with visual room layout selectors, Express backend with pricing calculation algorithms, and database storage.",
      keyDecisions: ["Instant quote calculation engine providing immediate transparent estimates."],
      challenges: "Accurate hardware package estimation based on property square footage.",
      solutions: "Created tiered preset matrices based on typical residential and commercial floor plans.",
      futureImprovements: "Interactive 2D floorplan drawing tool using HTML5 Canvas."
    }
  },
  {
    id: "08",
    title: "TrekGear Hub",
    tagline: "High-Throughput Gear Rental Backend",
    category: "BACKEND SYSTEM",
    isFlagship: false,
    description: "High-throughput gear rental and inventory backend architecture optimized for low-latency queries, concurrency-safe reservation locks, and structured role-based access control.",
    tech: ["Node.js", "Express", "SQLite (WAL mode)", "JWT Auth", "REST APIs", "Jest"],
    image: "/images/projects/trekgear.png",
    featuredInStudio: false,
    highlights: [
      "Optimistic locking mechanism preventing duplicate gear reservations during peak rental windows",
      "SQLite WAL (Write-Ahead Logging) mode delivering sub-15ms query response times",
      "Comprehensive test suite covering authentication, inventory queries, and checkout lifecycles"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#",
    caseStudy: {
      overview: "TrekGear Hub is a focused backend engineering project demonstrating high-concurrency database design, transaction safety, and clean RESTful API architecture for rental inventory.",
      problem: "High-demand rental dates often suffer from race conditions where two customers book the same physical equipment simultaneously.",
      architecture: "Node.js Express REST API using SQLite configured with Write-Ahead Logging (WAL) for high concurrent read throughput, paired with atomic transaction blocks.",
      keyDecisions: ["Used database transaction locks to verify item availability before confirming reservations."],
      challenges: "Preventing inventory discrepancies during simultaneous user checkouts.",
      solutions: "Implemented atomic `BEGIN IMMEDIATE` transaction blocks and optimistic version checks.",
      futureImprovements: "Migration script for PostgreSQL clustering and automated return inspection tracking."
    }
  }
];

export const SKILL_CATEGORIES = [
  {
    category: "Programming",
    code: "A",
    description: "Core languages used for systems, automation & application engineering",
    skills: [
      { name: "Python", highlight: "Primary for AI & Agents", level: "Proficient" },
      { name: "JavaScript (ES6+)", highlight: "Primary for Web & Full-Stack", level: "Proficient" },
      { name: "Java", highlight: "Academic & Object-Oriented Fundamentals", level: "Beginner" },
      { name: "HTML5 & CSS3", highlight: "Semantic Structure & Styling", level: "Proficient" }
    ]
  },
  {
    category: "AI & Automation",
    code: "B",
    description: "Autonomous agents, LLM orchestration and practical intelligent workflows",
    skills: [
      { name: "LLM Integrations", highlight: "Gemini, Groq, OpenAI APIs", level: "Proficient" },
      { name: "Browser Automation", highlight: "Playwright & Puppeteer", level: "Proficient" },
      { name: "Autonomous Agents", highlight: "ReAct loops, Cron Daemons, Human-in-the-Loop", level: "Proficient" },
      { name: "Generative AI APIs", highlight: "Prompt pipelines, JSON Schema outputs", level: "Proficient" },
      { name: "Document RAG", highlight: "PDF parsing, semantic context ingestion", level: "Working Knowledge" },
      { name: "Multimodal OCR", highlight: "Image extraction & translation", level: "Working Knowledge" }
    ]
  },
  {
    category: "Frontend Engineering",
    code: "C",
    description: "Modern, high-performance user interfaces and responsive web architectures",
    skills: [
      { name: "React", highlight: "Hooks, custom architecture, dynamic state", level: "Proficient" },
      { name: "Vite", highlight: "Modern build tooling & bundle optimization", level: "Proficient" },
      { name: "Tailwind CSS", highlight: "Design systems & responsive layouts", level: "Proficient" },
      { name: "Framer Motion", highlight: "Physics-based choreography & transitions", level: "Proficient" },
      { name: "Three.js", highlight: "Creative canvas & 3D particle systems", level: "Working Knowledge" }
    ]
  },
  {
    category: "Backend Engineering",
    code: "D",
    description: "RESTful services, server architecture and API design",
    skills: [
      { name: "Node.js", highlight: "Asynchronous runtime & server daemons", level: "Proficient" },
      { name: "Express.js", highlight: "REST APIs, middleware & route security", level: "Proficient" },
      { name: "REST APIs", highlight: "Resource modeling, HTTP status semantics", level: "Proficient" },
      { name: "FastAPI", highlight: "Python asynchronous microservices", level: "Working Knowledge" },
      { name: "WebSockets", highlight: "Real-time bidirectional event streams", level: "Working Knowledge" }
    ]
  },
  {
    category: "Databases & Storage",
    code: "E",
    description: "Relational, document, and local database management systems",
    skills: [
      { name: "SQLite", highlight: "WAL mode, zero-config local storage", level: "Proficient" },
      { name: "MySQL", highlight: "Relational schemas, indexing & queries", level: "Proficient" },
      { name: "MongoDB", highlight: "Document modeling & aggregation pipelines", level: "Working Knowledge" },
      { name: "DBMS Concepts", highlight: "Normalization, ACID transactions, locking", level: "Proficient" }
    ]
  },
  {
    category: "Developer Tools & DevOps",
    code: "F",
    description: "Version control, deployment platforms and development workflow",
    skills: [
      { name: "Git & GitHub", highlight: "Branching, PRs, version control", level: "Proficient" },
      { name: "Vercel", highlight: "Production deployments, SPA routing, analytics", level: "Proficient" },
      { name: "Postman", highlight: "API testing, automated request suites", level: "Proficient" },
      { name: "Chrome DevTools", highlight: "Performance profiling, DOM debugging", level: "Proficient" },
      { name: "Linux / Windows CLI", highlight: "Shell scripting & process management", level: "Proficient" }
    ]
  }
];

export const EDUCATION_EXPERIENCE = {
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    major: "Computer Science and Engineering (Artificial Intelligence & Machine Learning)",
    institution: "Aurora Higher Education and Research Academy (Deemed to be University)",
    location: "Hyderabad, Telangana, India",
    focus: [
      "Artificial Intelligence & Machine Learning Fundamentals",
      "Data Structures and Algorithms (DSA)",
      "Database Management Systems (DBMS)",
      "Operating Systems & Computer Networks",
      "Full-Stack Web Development & API Engineering"
    ]
  },
  milestones: [
    {
      title: "Smart India Hackathon (SIH)",
      badge: "NATIONAL INITIATIVE",
      description: "Engineered KarigarX: An AI-driven multimodal cataloging and market linkage platform empowering traditional Indian artisan clusters through automatic craft recognition and multilingual translations."
    },
    {
      title: "Technical Presentation Winner",
      badge: "INSTITUTIONAL LEVEL",
      description: "Awarded Best Presentation for 'Cineworld Frontend Architecture & Stream Optimization' analyzing high-throughput media streaming and low-latency frontend architectures."
    },
    {
      title: "Full-Stack Project Development",
      badge: "PRODUCTION SYSTEMS",
      description: "Engineered and deployed 8+ complete software projects including the ERP Automation Agent, StudyAI multi-API platform, and enterprise administration dashboards."
    }
  ]
};

export const CAPABILITIES = [
  {
    id: "001",
    number: "001",
    title: "GENERATIVE AI & LLM SYSTEMS",
    description: "Building AI-powered applications using LLM APIs, intelligent prompting and model integrations.",
    details: "Architecting multi-provider model routing between Google Gemini for multimodal reasoning and Groq for sub-second inference. Implementing document-grounded retrieval-augmented generation (RAG) and structured JSON schema response pipelines.",
    tech: ["Gemini API", "Groq API", "OpenAI APIs", "Prompt Engineering", "PDF RAG", "Python"],
    relatedProject: {
      name: "StudyAI",
      id: "02",
      category: "Multi-API AI Study Platform",
      link: "#work",
      github: "https://github.com/bharathkunde44-ux/study_ai"
    }
  },
  {
    id: "002",
    number: "002",
    title: "AUTONOMOUS AI AGENTS",
    description: "Developing browser automation agents, task execution workflows and human-in-the-loop systems.",
    details: "Engineering background daemon workers using Playwright and Puppeteer to authenticate and scrape dynamic single-page enterprise portals. Dispatches multi-channel alerts (WhatsApp, Email, Telegram fallback) with strict student approval gates before action.",
    tech: ["Playwright", "Puppeteer", "Python", "Node.js", "Telegram Bot API", "WhatsApp API", "Cron Workers"],
    relatedProject: {
      name: "ERP Automation Agent",
      id: "01",
      category: "Flagship Autonomous Browser Agent",
      link: "#work",
      github: "https://github.com/bharathkunde44-ux"
    }
  },
  {
    id: "003",
    number: "003",
    title: "FULL-STACK APPLICATIONS",
    description: "Building responsive web applications with React, JavaScript and backend integrations.",
    details: "Crafting modern single-page applications with React 19, Vite, and Tailwind CSS. Implementing component-level state architecture, high-fidelity responsive layouts, and smooth animations.",
    tech: ["React", "JavaScript (ES6+)", "Vite", "Tailwind CSS", "Framer Motion", "Three.js"],
    relatedProject: {
      name: "Vishwa Technologies / CCTV Booking",
      id: "06",
      category: "Commercial Client Portal & Admin",
      link: "#work",
      github: "https://github.com/bharathkunde44-ux"
    }
  },
  {
    id: "004",
    number: "004",
    title: "BACKEND & DATABASE SYSTEMS",
    description: "Developing REST APIs, server-side logic, authentication and database-driven applications.",
    details: "Designing resilient RESTful API endpoints with Express and Node.js. Configuring SQLite with Write-Ahead Logging (WAL) for concurrency-safe transactions, JWT authentication, and structured database schemas.",
    tech: ["Node.js", "Express.js", "REST APIs", "SQLite (WAL)", "MySQL", "MongoDB", "JWT Auth"],
    relatedProject: {
      name: "TrekGear Hub",
      id: "08",
      category: "High-Throughput Inventory Backend",
      link: "#work",
      github: "https://github.com/bharathkunde44-ux"
    }
  },
  {
    id: "005",
    number: "005",
    title: "PRODUCT ENGINEERING",
    description: "Turning practical problems into usable digital products through development, integration and iteration.",
    details: "Translating underserved operational challenges into deployed products—from artisan multimodal cataloging to automated college workflow tracking with real user testing.",
    tech: ["Product Architecture", "Computer Vision", "Multilingual OCR", "FastAPI", "Full Lifecycle Deployment"],
    relatedProject: {
      name: "KarigarX",
      id: "03",
      category: "AI Market Linkage for Artisans",
      link: "#work",
      github: "https://github.com/bharathkunde44-ux"
    }
  }
];

export const METADATA_ITEMS = [
  { label: "LOCATION", value: "HYDERABAD, IN" },
  { label: "COORDINATES", value: "17.3850° N, 78.4867° E" },
  { label: "TARGETING", value: "GEN AI INTERNSHIPS & ROLES" },
  { label: "SPECIALIZATION", value: "GEN AI & FULL-STACK" },
  { label: "LOCAL TIME", value: "UTC +5:30 (IST)" }
];
