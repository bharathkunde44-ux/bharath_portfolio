export const PERSONAL_INFO = {
  name: "BHARATH KUNDE",
  firstName: "BHARATH",
  lastName: "KUNDE",
  title: "AI ENGINEER / FULL-STACK DEVELOPER",
  shortIntro: "I build intelligent systems, autonomous AI agents and digital products that solve real problems.",
  fullIntro: [
    "I'm Bharath Kunde, a developer exploring the intersection of artificial intelligence, software engineering and automation.",
    "I enjoy turning ambitious ideas into working products, building AI-powered systems and experimenting with new technologies."
  ],
  location: "Hyderabad, Telangana, India",
  coordinates: "17.3850° N, 78.4867° E",
  timezone: "IST (UTC +5:30)",
  availability: "AVAILABLE FOR ROLES & COLLABORATION",
  email: "bharathkunde44@gmail.com",
  github: "https://github.com/bharathkunde44-ux",
  linkedin: "https://linkedin.com/in/bharath-kunde-a95334377",
  resumeUrl: "/Bharath_Kunde_Resume.pdf",
};

export const PROJECTS = [
  {
    id: "01",
    title: "AEGIS",
    tagline: "Autonomous AI Engineering OS",
    category: "AI SYSTEM / AUTONOMOUS OS",
    description: "Multi-agent autonomous engineering operating system that takes high-level specifications and plans, synthesizes code, iteratively debugs, and runs automated sandbox verification.",
    tech: ["Python", "FastAPI", "Multi-Agent DAG", "AST Parser", "Sandbox Runtime", "OpenRouter"],
    image: "/images/projects/aegis.png",
    featuredInStudio: true,
    highlights: [
      "Dependency DAG planning with autonomous error recovery",
      "Isolated code execution sandbox with real-time test telemetry",
      "Multi-agent supervisor pattern with automated rollback safeguards"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#"
  },
  {
    id: "02",
    title: "StudyAI",
    tagline: "Multi-API AI-Powered Study Platform",
    category: "FULL-STACK AI PLATFORM",
    description: "Modular AI education platform integrating hot-swappable provider architectures across Text, Vision, PDF RAG, Speech Synthesis, and interactive 3D visual study companions.",
    tech: ["React 19", "TypeScript", "Three.js / R3F", "Node.js", "Express", "Multi-API Gateway"],
    image: "/images/projects/studyai.png",
    featuredInStudio: true,
    highlights: [
      "Modular multi-provider registry for LLMs, TTS and Vision models",
      "Interactive 3D AI companion mesh powered by Three.js & Fiber",
      "Document ingestion pipeline with vectorized semantic search"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#"
  },
  {
    id: "03",
    title: "KarigarX",
    tagline: "AI Market Linkage & Multimodal Cataloging",
    category: "MULTIMODAL AI & ARTISAN PLATFORM",
    description: "AI-powered market linkage and multimodal cataloging system for Indian artisans, translating raw craft imagery into localized catalog metadata, global pricing indexes, and direct buyer discovery.",
    tech: ["Python", "Computer Vision", "PyTorch", "React", "Node.js", "Multilingual OCR"],
    image: "/images/projects/karigarx.jpg",
    featuredInStudio: false,
    highlights: [
      "Multimodal craft feature extraction and classification",
      "Dynamic fair-value market estimation based on labor & material inputs",
      "Zero-friction multilingual onboarding for traditional craft clusters"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#"
  },
  {
    id: "04",
    title: "ERP Agent",
    tagline: "Autonomous Browser Agent & Workflow Engine",
    category: "AUTONOMOUS BROWSER AGENT",
    description: "Headless autonomous agent engineered in Node.js to monitor institutional ERP deadline streams, extract assignment requirement schemas, trigger verification loops, and perform deterministic auto-submissions.",
    tech: ["Node.js", "Playwright", "Puppeteer", "LLM Automation", "SQLite", "Cron Orchestrator"],
    image: "/images/projects/erp-agent.png",
    featuredInStudio: true,
    highlights: [
      "Resilient session state persistence through anti-bot challenges",
      "Deterministic DOM selector fallbacks and layout diffing",
      "Scheduled cron daemon with encrypted local credential vault"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#"
  },
  {
    id: "05",
    title: "OpenClaw",
    tagline: "Autonomous AI Agents & Tool-Based Workflows",
    category: "AGENTIC TOOL RUNTIME",
    description: "High-performance autonomous tool runtime executing multi-step developer workflows with self-correcting error recovery, sandbox isolation, and dynamic tool schema generation.",
    tech: ["Python", "ReAct Loops", "Tool Orchestration", "REST APIs", "Vector Memory", "FastAPI"],
    image: "/images/projects/openclaw.png",
    featuredInStudio: true,
    highlights: [
      "Dynamic tool reflection and dynamic parameter validation",
      "Parallel task fan-out and aggregation pipeline",
      "Streamed execution telemetry with human-in-the-loop pause gates"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#"
  },
  {
    id: "06",
    title: "Vishwa Technologies",
    tagline: "Business Website & Administration Platform",
    category: "ENTERPRISE WEB & ADMIN",
    description: "Comprehensive corporate presence and client administration portal for security surveillance infrastructure, featuring real-time project portfolios, booking dispatch, and management workflows.",
    tech: ["React", "Node.js", "Express", "REST APIs", "Tailwind CSS", "Admin Dashboard"],
    image: "/images/projects/vishwa.png",
    featuredInStudio: false,
    highlights: [
      "Corporate service showcase with sector-specific case studies",
      "Role-based administrative control pane for quote approvals",
      "Automated lead capture with instant email notification webhooks"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#"
  },
  {
    id: "07",
    title: "Smart CCTV Booking",
    tagline: "Full-Stack CCTV Installation Booking Platform",
    category: "FULL-STACK PLATFORM",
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
    demo: "#"
  },
  {
    id: "08",
    title: "TrekGear Hub",
    tagline: "High-Throughput Gear Rental Backend",
    category: "BACKEND SYSTEM",
    description: "High-throughput gear rental and inventory backend architecture optimized for low-latency queries, concurrency-safe reservation locks, and structured role-based access control.",
    tech: ["Node.js", "Express", "SQLite (WAL mode)", "JWT Auth", "REST APIs", "Jest"],
    image: "/images/projects/trekgear.png",
    featuredInStudio: false,
    highlights: [
      "Optimistic locking mechanism preventing duplicate gear reservations",
      "SQLite WAL (Write-Ahead Logging) mode delivering sub-15ms response times",
      "Comprehensive test suite covering authentication and checkout lifecycles"
    ],
    github: "https://github.com/bharathkunde44-ux",
    demo: "#"
  }
];

export const CAPABILITIES = [
  {
    id: "01",
    title: "AI ENGINEERING",
    description: "AI applications, LLM integrations and intelligent workflows.",
    details: "Engineering production-grade LLM applications, custom prompt pipelines, retrieval-augmented generation (RAG), and multi-provider AI model gateways."
  },
  {
    id: "02",
    title: "AUTONOMOUS AGENTS",
    description: "AI agents, browser automation and tool orchestration.",
    details: "Designing autonomous cognitive loops (ReAct, DAG execution), browser automation with Playwright/Puppeteer, and tool-augmented agent workflows."
  },
  {
    id: "03",
    title: "FULL-STACK DEVELOPMENT",
    description: "Modern React applications and backend systems.",
    details: "Crafting responsive, high-performance web applications with React, Vite, modern state architectures, and robust client-side experiences."
  },
  {
    id: "04",
    title: "BACKEND ENGINEERING",
    description: "Node.js, Express, APIs and databases.",
    details: "Building clean RESTful APIs, microservices, and database layers across SQLite, MySQL, and MongoDB with secure authentication and caching."
  },
  {
    id: "05",
    title: "PRODUCT DEVELOPMENT",
    description: "Taking ideas from concept to working software.",
    details: "Translating ambiguous problem statements into technical architectures, clickable prototypes, and deployable production software."
  }
];

export const TECH_STACK = [
  { name: "Python", category: "Core & AI" },
  { name: "JavaScript", category: "Core & Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "Three.js", category: "Creative Dev" },
  { name: "AI APIs", category: "AI Systems" },
  { name: "REST APIs", category: "Backend" },
  { name: "SQLite", category: "Databases" },
  { name: "MySQL", category: "Databases" },
  { name: "MongoDB", category: "Databases" },
  { name: "Git", category: "DevOps & Tools" }
];

export const METADATA_ITEMS = [
  { label: "LOCATION", value: "HYDERABAD, IN" },
  { label: "COORDINATES", value: "17.3850° N, 78.4867° E" },
  { label: "SPECIALIZATION", value: "AI SYSTEMS & AUTOMATION" },
  { label: "AVAILABILITY", value: "OPEN FOR ROLES" },
  { label: "LOCAL TIME", value: "UTC +5:30 (IST)" }
];
