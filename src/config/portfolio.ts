// ─────────────────────────────────────────────────────────────────────────────
//  PORTFOLIO CONFIG — Deepak B R
//  ✏️  Edit EVERYTHING about the site from this one file: name, titles, about,
//      skills, projects, timeline, education, certifications and socials.
//      Components read from here — no content is hardcoded in the UI.
// ─────────────────────────────────────────────────────────────────────────────

export const portfolio = {
  name: "Deepak B R",
  firstName: "Deepak",
  title: "AI Engineer | Full Stack Developer | Problem Solver",
  roles: ["AI Engineer", "Full Stack Developer", "Problem Solver"],
  badge: "Available for Internships & Opportunities",
  headline: "Engineering Intelligence. Building the Future.",
  subHeadline: "Building Intelligent Systems. Creating Powerful Digital Experiences.",
  intro:
    "I'm a Computer Science Engineering student passionate about Artificial Intelligence, Machine Learning, and Full Stack Development. I build intelligent applications that combine modern web technologies with AI to solve real-world problems.",
  email: "brdeepak0126@gmail.com",
  phone: "+91 63622 37995",
  location: "Bengaluru, India",
  resumePath: "/resume.pdf",
  socials: {
    github: "https://github.com/deepak-b-r",
    linkedin: "https://www.linkedin.com/in/deepak-br-991b81392",
    email: "mailto:brdeepak0126@gmail.com",
  },
  seo: {
    title: "Deepak B R — AI Engineer & Full Stack Developer",
    description:
      "Portfolio of Deepak B R, a Computer Science Engineering student building intelligent AI-powered applications and complete full-stack software products.",
    keywords: [
      "Deepak B R",
      "AI Engineer",
      "Full Stack Developer",
      "Next.js",
      "React",
      "Python",
      "Java",
      "Machine Learning",
      "Bengaluru",
    ],
  },
};

// ── About ────────────────────────────────────────────────────────────────────
export const about = {
  heading: "A developer who builds for real people and real problems.",
  paragraphs: [
    "I'm a Computer Science Engineering student at Nitte Meenakshi Institute of Technology, Bengaluru, focused on Artificial Intelligence and Full Stack Development. My interest is in intelligent systems — software that doesn't just store and display data, but understands, decides and helps.",
    "Every project I've built started with a real person and a real problem: a visually impaired user who can't find their belongings, a rider hitting the same pothole every day. That is the kind of software I want to keep building.",
    "I work across the stack — Java, Python and Next.js on the engineering side, with a genuine interest in interface design and accessibility on the product side. Hackathons taught me to ship working software under serious time pressure, and I learn fastest by building.",
  ],
  highlights: [
    "Computer Science Engineering background",
    "AI & intelligent systems enthusiast",
    "Full-stack web application development",
    "Accessibility-first, voice-first product design",
    "Continuous learner — I grow by shipping projects",
  ],
  stats: [
    { label: "Projects Built", value: 10, suffix: "+" },
    { label: "Technologies Explored", value: 15, suffix: "+" },
    { label: "Hackathons Participated", value: 3, suffix: "" },
  ],
};

// ── Skills ───────────────────────────────────────────────────────────────────
export interface SkillCategory {
  id: string;
  title: string;
  blurb: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    blurb: "The languages I write production and project code in.",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "HTML5", "CSS3", "SQL"],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    blurb: "Applying AI where it makes a product genuinely smarter.",
    skills: [
      "AI-Powered App Development",
      "AI API Integration",
      "Prompt Engineering",
      "Voice AI Interfaces",
      "On-Device Object Detection",
      "Intelligent Automation",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    blurb: "Interfaces that feel fast, clean and effortless to use.",
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
      "Voice-First UX",
      "Accessibility-First Design",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    blurb: "APIs and server logic that products can rely on.",
    skills: [
      "Flask",
      "Node.js Basics",
      "REST APIs",
      "Authentication (OAuth)",
      "Role-Based Access Control",
      "Prisma ORM",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Designing data models that stay clean as apps grow.",
    skills: ["SQLite", "MySQL", "PostgreSQL-Ready Schema Design"],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    blurb: "My everyday development and deployment toolkit.",
    skills: ["Git & GitHub", "Docker", "Linux", "VS Code", "Arduino IDE", "ESP32 / IoT"],
  },
];

// ── Projects ─────────────────────────────────────────────────────────────────
export type ProjectCategory = "Full Stack" | "AI" | "IoT";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  problem: string;
  description: string;
  features: string[];
  stack: string[];
  highlight?: string;
  caseStudy: string;
  githubUrl?: string;
  demoUrl?: string;
}

export const projectFilters: Array<"All" | ProjectCategory> = [
  "All",
  "Full Stack",
  "AI",
  "IoT",
];

export const projects: Project[] = [
  {
    id: "findit",
    title: "FindIt — Voice-Guided Object Finder",
    category: "AI",
    problem:
      "Blind and low-vision users cannot rely on screens to find everyday objects they've misplaced — and most apps still make them hunt for buttons first.",
    description:
      "An AI app that helps blind and low-vision users locate everyday objects using only their voice and the phone camera. The entire core flow works without touching the screen: the app asks what you lost, listens, understands, and guides you to it.",
    features: [
      "Voice-first flow: asks, listens and confirms everything out loud",
      "Synonym matching — 'purse', 'my phone', 'backpack' all understood",
      "On-device object detection with spoken camera guidance",
      "Two spoken retries, then large tap targets as an accessible fallback",
      "Reached the Grand Finale of iQOO Hackathon 2026 with a 3-member team",
    ],
    stack: ["Flutter", "Speech-to-Text", "Text-to-Speech", "On-Device Object Detection"],
    highlight: "Grand Finalist — iQOO Hackathon 2026",
    githubUrl: "https://github.com/deepak-b-r/find_it",
    caseStudy:
      "My design principle for FindIt: a blind user should never have to locate a button. Speech starts automatically on open, every step is confirmed by voice, and even failure paths (silence, gibberish, no connection) are handled with spoken retries before any visual fallback appears.",
  },
  {
    id: "pitwatch",
    title: "PitWatch — Smart Pothole Mapping",
    category: "IoT",
    problem:
      "Potholes killed 2,385 people in India in 2024 (MoRTH data) — and most are never reported, so they are never fixed.",
    description:
      "A bike-mounted IoT system that detects pothole impacts automatically and plots them on a live map, turning every rider into a road-quality reporter without them doing anything extra.",
    features: [
      "MPU6050 accelerometer detects the jolt of a pothole hit",
      "Cooldown logic so one pothole is never counted five times",
      "ESP32 serves a live Leaflet map from its own Wi-Fi hotspot",
      "Rider's phone supplies GPS; buzzer, LED and LCD confirm each hit",
      "Collected hits download as CSV — data a city can act on",
    ],
    stack: ["ESP32", "MPU6050", "Embedded C", "Leaflet"],
    highlight: "Built in 24 hours — Hacktivate 2026",
    caseStudy:
      "Built at Hacktivate 2026, a 24-hour Hardware + AI hackathon at IEEE Ramaiah. The kit had no GPS module, so the design pairs the sensor board with the rider's phone for location — a constraint that made the system cheaper and simpler, not weaker.",
  },
  {
    id: "hotel-library",
    title: "Hotel & Library Management Systems",
    category: "Full Stack",
    problem:
      "Small hotels and libraries often run on registers and spreadsheets — bookings clash, books get lost, and records are hard to search.",
    description:
      "Two complete management web applications: a hotel system for rooms, bookings and an operational dashboard, and a library system for books, members and issue/return tracking.",
    features: [
      "Hotel: room management, booking flow and live dashboard",
      "Library: book catalogue, member records, issue & return tracking",
      "Clean server-rendered interfaces with SQLite persistence",
      "Both packaged as Docker images for one-command deployment",
    ],
    stack: ["Python", "Flask", "SQLite", "Docker"],
    caseStudy:
      "A study in building complete CRUD products properly: data modelling first, then routes, then interface — and Docker packaging so the exact same app runs anywhere.",
  },
  {
    id: "fintrack",
    title: "FinTrack — Monthly Expense Tracker",
    category: "Full Stack",
    problem:
      "Many people lose track of where their money goes each month because everyday spending is scattered and rarely reviewed by category.",
    description:
      "A simple finance tracker that records monthly expenses and splits them by category, so people can see where their money went and maintain their finances with less effort.",
    features: [
      "Record and track expenses across the month in one place",
      "Split expenses by categories such as food, travel, bills and shopping",
      "Category-wise view makes it clear where the month's money went",
      "A simple flow designed for everyday personal finance",
    ],
    stack: ["Expense Tracking", "Category Budgets", "Monthly Summaries", "Personal Finance"],
    highlight: "Personal Finance · Monthly Expense Tracking",
    caseStudy:
      "FinTrack keeps the flow deliberately simple: record an expense, place it in a category, and review the month category by category. That makes it useful for everyday money habits without the complexity of a full accounting tool.",
  },
];

// ── AI & ML section ──────────────────────────────────────────────────────────
export const aiSection = {
  eyebrow: "AI & Machine Learning",
  title: "Exploring the Intelligence Behind Technology.",
  description:
    "I build AI into products where it removes friction — understanding speech, recognising objects, and automating the steps people shouldn't have to do by hand.",
  capabilities: [
    {
      id: "ai-apps",
      title: "AI-Powered Applications",
      description:
        "End-to-end apps where AI is the core experience, not a sticker on top — like a voice-guided object finder for blind users.",
    },
    {
      id: "llm",
      title: "Generative AI & LLM Integration",
      description:
        "Connecting applications to modern AI APIs and shaping behaviour with careful prompt engineering.",
    },
    {
      id: "voice",
      title: "Voice & Speech Interfaces",
      description:
        "Speech-to-text and text-to-speech flows that let people use software hands-free and eyes-free.",
    },
    {
      id: "vision",
      title: "On-Device Vision",
      description:
        "Object detection that runs on the device itself — fast, private, and working without a connection.",
    },
    {
      id: "automation",
      title: "Intelligent Automation",
      description:
        "Systems that sense, decide and act — from accelerometer-based pothole detection to smart validation flows.",
    },
    {
      id: "data",
      title: "Data-Driven Decisions",
      description:
        "Turning raw events into maps, analytics and exports that people can actually act on.",
    },
  ],
  pipeline: ["Sense", "Understand", "Decide", "Act", "Learn"],
};

// ── Full Stack section ───────────────────────────────────────────────────────
export const fullStackSection = {
  eyebrow: "Full Stack Development",
  title: "From Frontend to Backend. From Idea to Deployment.",
  description:
    "I build complete applications — the interface people touch, the APIs behind it, the data underneath, and the AI woven through it.",
  flow: [
    { id: "frontend", label: "Frontend", detail: "React / Next.js interfaces" },
    { id: "api", label: "Backend APIs", detail: "REST services & business logic" },
    { id: "auth", label: "Authentication", detail: "OAuth sign-in & role-based access" },
    { id: "db", label: "Database", detail: "Modelled, queryable data" },
    { id: "ai", label: "AI Integration", detail: "Voice, vision & AI APIs" },
    { id: "deploy", label: "Deployment", detail: "Packaged & shipped with Docker" },
  ],
  capabilities: [
    "Responsive frontend development",
    "Backend architecture & REST API development",
    "Database design & ORM modelling",
    "User authentication & access control",
    "AI service integration",
    "Application packaging & deployment",
  ],
};

// ── Experience / timeline ────────────────────────────────────────────────────
export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  description: string;
  tag: string;
}

export const timeline: TimelineItem[] = [
  {
    period: "2026",
    title: "FinTrack — Monthly Expense Tracker",
    org: "Personal Finance Project",
    description:
      "Built FinTrack, a simple monthly expense tracker that splits expenses by category — food, travel, bills and shopping — so people can see where their money goes and maintain their finances easily.",
    tag: "Project",
  },
  {
    period: "2026",
    title: "AWS Hackathon",
    org: "AWS Hack",
    description: "Participated in the AWS hackathon.",
    tag: "Hackathon",
  },
  {
    period: "2026",
    title: "Grand Finalist — iQOO Hackathon 2026",
    org: "iQOO Hackathon · Grand Finale",
    description:
      "Reached the Grand Finale with FindIt, a voice-guided object finder for blind and low-vision users, built with a 3-member team. I owned the voice-first experience design.",
    tag: "Hackathon",
  },
  {
    period: "2026",
    title: "Hacktivate 2026 — Hardware + AI",
    org: "Pravrutti 2.0 · IEEE Ramaiah",
    description:
      "Built PitWatch in 24 hours: an ESP32 + accelerometer system that detects potholes from a moving bike and maps them live.",
    tag: "Hackathon",
  },
];

// ── Education ────────────────────────────────────────────────────────────────
export const education = {
  degree: "B.E. in Computer Science & Engineering",
  college: "Nitte Meenakshi Institute of Technology",
  location: "Bengaluru, India",
  period: "2024 – 2028",
  status: "Currently in 5th Semester",
  coursework: [
    "Data Structures",
    "OOP with Java",
    "DBMS",
    "Web Technologies",
    "Java Full Stack Training — Crack the Campus",
  ],
};

// ── Certifications ───────────────────────────────────────────────────────────
// Add entries here and the Certifications section appears on the site
// automatically. Leave empty to hide the section. Example shape:
// { name: "…", issuer: "…", date: "…", url: "https://…" }
export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export const certifications: Certification[] = [];

// ── Navigation ───────────────────────────────────────────────────────────────
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "AI", href: "#ai" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
