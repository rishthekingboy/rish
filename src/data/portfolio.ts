export interface ProjectItem {
  id: string;
  title: string;
  category: "enterprise" | "canvas" | "systems";
  categoryLabel: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Rishabh Singh",
  role: "Senior Software Developer",
  tagline: "Full Stack (MERN, Next.js, Microsoft Azure)",
  headline: "Building fast, scalable web platforms from UI to serverless cloud.",
  summary:
    "Senior Software Developer with 4+ years of full stack experience across the MERN stack, Next.js, TypeScript, and Microsoft Azure. I architect serverless microservices, optimize Core Web Vitals and API latency, and lead SDLC workflows while mentoring junior developers.",
  location: "Bareilly, Uttar Pradesh, India",
  email: "rishmark98@gmail.com",
  phone: "+91 7906441138",
  github: "https://github.com/rishthekingboy",
  linkedin: "https://linkedin.com/in/rishthekingboy",
  resumePath: "/Rishabh_Singh_Resume.pdf",
};

export const IMPACT_METRICS = [
  { value: "-40%", label: "API response latency on 500+ DAU modules", accent: "text-blue-600 dark:text-blue-400" },
  { value: "+25%", label: "Lighthouse & Core Web Vitals boost", accent: "text-emerald-600 dark:text-emerald-400" },
  { value: "-15%", label: "Azure serverless infrastructure cost saved", accent: "text-indigo-600 dark:text-indigo-400" },
  { value: "-20%", label: "Production bugs reduced via Jest & reviews", accent: "text-amber-600 dark:text-amber-400" },
];

export const EXPERIENCE = {
  company: "Algoscale",
  currentRole: "Senior Software Developer",
  currentPeriod: "May 2024 – Present",
  previousRole: "Software Developer",
  previousPeriod: "June 2022 – April 2024",
  bullets: [
    {
      lead: "Next.js Architecture:",
      text: "Spearheaded architecture and development of enterprise-scale Next.js and TypeScript applications, optimizing SEO and Core Web Vitals to achieve a 25% increase in Lighthouse scores.",
    },
    {
      lead: "Serverless Backends:",
      text: "Engineered serverless Node.js backends with Azure Function Apps using event-triggered and timer-triggered functions, reducing infrastructure costs by 15% while maintaining high availability for concurrent global users.",
    },
    {
      lead: "Database & API Performance:",
      text: "Refined query patterns in MongoDB and Azure Cosmos DB and optimized data fetching with TanStack Query, reducing API response latency by 40% for high-traffic modules (500+ daily active users).",
    },
    {
      lead: "Component Library & State:",
      text: "Developed a reusable, configuration-driven component library with React.js, Next.js, and Storybook, paired with Redux Toolkit, Zustand, and Tailwind CSS.",
    },
    {
      lead: "Engineering Standards & DevOps:",
      text: "Led code reviews, mentored junior developers, improved unit testing with Jest (-20% production bugs), and owned end-to-end GitLab CI/CD and Docker pipelines.",
    },
  ],
};

export const EDUCATION = {
  degree: "Bachelor of Technology (B.Tech)",
  institution: "Abdul Kalam Technical University",
  period: "2018 – 2022",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "ddm",
    title: "Digital Distribution Management (Insurance / FinTech)",
    category: "enterprise",
    categoryLabel: "Enterprise & Cloud",
    summary:
      "High-security, multi-agency platform with complex RBAC and systematized compliance protocols on Microsoft Azure.",
    highlights: [
      "Designed multi-agency identity, access control, and compliance workflows using Microsoft Entra ID (Azure AD).",
      "Developed Node.js microservices and a modular TypeScript UI for real-time commission tracking, location-based staff auditing, and agency restriction logic.",
      "Implemented event-triggered and timer-triggered Azure Function Apps backed by Azure Cosmos DB, Blob Storage, and Azure Front Door.",
    ],
    tags: ["Node.js", "TypeScript", "Azure Functions", "Cosmos DB", "Entra ID", "Azure Front Door"],
  },
  {
    id: "collab-board",
    title: "CollabBoard — Offline-First Infinite Whiteboard & Docs",
    category: "canvas",
    categoryLabel: "Frontend & Canvas",
    summary:
      "Miro + Notion inspired local-first collaborative canvas engineered as a pnpm + Turborepo monorepo.",
    highlights: [
      "Decoupled HTML5 Canvas engine using rbush R-Tree O(log n) viewport culling for smooth 60–120 FPS pan, zoom, and hit-testing.",
      "High-frequency pen tablet support using PointerEvent.getCoalescedEvents(), perfect-freehand pressure sensitivity, and palm rejection.",
      "Embedded Tiptap collaborative rich-text docs synced via Yjs CRDTs, IndexedDB offline storage, and a Node.js WebSocket relay.",
    ],
    tags: ["React 19", "TypeScript", "HTML5 Canvas", "rbush R-Tree", "Yjs CRDT", "Tiptap"],
  },
  {
    id: "healthcare-lms",
    title: "Healthcare Laboratory Management System",
    category: "enterprise",
    categoryLabel: "Enterprise & Cloud",
    summary:
      "Scalable SaaS platform digitizing dental healthcare laboratory workflows across multiple geographic locations.",
    highlights: [
      "Built multi-location operational dashboards with dynamic reporting and real-time lab status tracking.",
      "Implemented inventory management modules and responsive interfaces using React.js and Tailwind CSS.",
    ],
    tags: ["React.js", "Tailwind CSS", "SaaS", "Dashboards", "REST APIs"],
  },
  {
    id: "morph-ast",
    title: "MorphAST Studio",
    category: "canvas",
    categoryLabel: "Frontend & Canvas",
    summary:
      "Bidirectional JSX/TSX AST Visual Builder & automated WCAG 2.1 contrast design token compiler.",
    highlights: [
      "Built a recursive-descent JSX/TSX AST parser and deterministic code generator inside a pnpm + Turborepo monorepo.",
      "Implemented an automated WCAG 2.1 relative-luminance contrast solver for accessible design systems.",
    ],
    tags: ["React 19", "TypeScript", "AST Parser", "WCAG 2.1", "Turborepo"],
  },
  {
    id: "dispatch-pulse",
    title: "DispatchPulse Event & Webhook Engine",
    category: "systems",
    categoryLabel: "Systems & OSS",
    summary:
      "Distributed event and webhook delivery engine designed for guaranteed delivery and resilience under failure.",
    highlights: [
      "Implemented transactional outbox, idempotency keys, exponential backoff retries, and circuit breaker patterns.",
      "Built real-time delivery observability with Next.js, PostgreSQL, Redis, and Docker.",
    ],
    tags: ["Next.js", "PostgreSQL", "Redis", "Docker", "Outbox Pattern"],
  },
  {
    id: "social-reading",
    title: "Social Reading & Content Platform",
    category: "enterprise",
    categoryLabel: "Enterprise & Cloud",
    summary:
      "Community platform with real-time messaging and optimized content delivery pipelines for book reviews and social sharing.",
    highlights: [
      "Engineered real-time messaging and community feeds for book reviews and discussions.",
      "Optimized content delivery pipelines for fast page loads and smooth browsing.",
    ],
    tags: ["MERN Stack", "Real-Time Messaging", "Node.js", "Content Delivery"],
  },
  {
    id: "zen-rbac",
    title: "zen-rbac Authorization Library",
    category: "systems",
    categoryLabel: "Systems & OSS",
    summary:
      "Type-safe Role-Based Access Control authorization library tailored for Next.js and Nest.js applications.",
    highlights: [
      "Designed declarative policy evaluation with strict TypeScript inference for route and resource guards.",
      "Lightweight, zero-bloat architecture built for multi-tenant SaaS applications.",
    ],
    tags: ["TypeScript", "RBAC", "Next.js", "Nest.js", "Open Source"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
      "Tailwind CSS",
      "Storybook",
      "Core Web Vitals",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "GraphQL",
      "Microservices",
      "Role-Based Access Control (RBAC)",
      "Python",
      "SQL",
    ],
  },
  {
    category: "Cloud & Serverless",
    items: [
      "Microsoft Azure",
      "Azure Function Apps",
      "Azure Durable Functions",
      "Event & Timer Triggers",
      "Azure Blob Storage",
      "Azure Front Door",
      "Microsoft Entra ID",
    ],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "Azure Cosmos DB", "NoSQL", "Redis (Caching)"],
  },
  {
    category: "AI & LLM Tools",
    items: [
      "OpenAI & Anthropic APIs",
      "Vercel AI SDK",
      "AI Agents",
      "Prompt Engineering",
      "Cursor",
      "GitHub Copilot",
    ],
  },
  {
    category: "DevOps & Practices",
    items: [
      "GitLab CI/CD",
      "Docker",
      "Git",
      "Webpack",
      "Jest",
      "System Design",
      "Code Reviews & Mentoring",
    ],
  },
];
