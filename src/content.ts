export interface Project {
  id: string;
  runId: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  liveUrl: string;
  liveStatus: "live" | "updating";
  githubUrl: string;
  thumbnail?: string;
  accentColor: string;
  category: ("AI-ML" | "Full-Stack" | "Community")[];
  flagship?: boolean;
  badge?: string;
  ownershipNote: string;
  problem: string;
  build: string;
  result: string;
  tags: string[];
  skillsUsed: string[];
  metrics: { label: string; value: string }[];
  sparkline: number[];
}

export interface SkillGroup {
  id: "Data & AI" | "Web" | "Platforms";
  label: string;
  skills: { name: string; note?: string; projects: string[] }[];
}

export interface TerminalPrompt {
  id: string;
  label: string;
  query: string;
  answer: string[];
}

export const GITHUB_USERNAME = "meetukani34-prog";
const GITHUB_BASE = `https://github.com/${GITHUB_USERNAME}`;
const LINKEDIN_URL = "https://www.linkedin.com/in/meet-ukani-0146a7383/";

export const SITE_CONFIG = {
  name: "Meet Ukani",
  shortMark: "MU // LAB",
  siteTitle: "Meet Ukani — AI & Data Science Portfolio",
  siteDescription:
    "MODEL LAB / Mission Control — Portfolio of Meet Ukani, Data Science undergraduate at Rathinam Institute of Technology, Bengaluru building AI-powered products that actually ship.",
  location: "Bengaluru, Karnataka, India",
  email: "meet.ukani01@gmail.com",
  github: GITHUB_BASE,
  linkedin: LINKEDIN_URL,
  photoPath: "/meet-cutout.webp" as string | null,
  resumePath: "/resume/meet-ukani-resume.pdf" as string | null,
  statusText: "Open to internships",
};

export const HERO = {
  eyebrow: "DATA SCIENCE • AI • BUILDER — BENGALURU, INDIA",
  splitLine: "Data Science undergrad × AI/ML + Full-Stack builder",
  headline: "I build AI products that actually ship.",
  rotatingRoles: [
    "AI Builder",
    "Data Science Student",
    "Full-Stack Developer",
    "Vice President, All Student Clubs",
    "Problem Solver",
  ],
  subheadline:
    "I'm Meet Ukani, a Data Science undergraduate at Rathinam Institute of Technology, Bengaluru. I build AI-powered products — from an exam platform used by my own college to a solo-built AI security suite — and I lead all student clubs on campus.",
  modelCardPipeline: "inputs: messy data → outputs: shipped products",
  metrics: [
    { label: "CGPA", value: 8.15, decimals: 2, suffix: "" },
    { label: "Oracle AI", value: 98, decimals: 0, suffix: "%" },
    { label: "VP, All Clubs", value: 1, decimals: 0, prefix: "#", suffix: "" },
    { label: "Live Projects", value: 3, decimals: 0, suffix: "" },
  ],
};

export const PROOF_STRIP = [
  { stat: "8.15/10", label: "CGPA" },
  { stat: "98%", label: "Oracle AI Foundations" },
  { stat: "3", label: "Live projects deployed" },
  { stat: "94", label: "Commits on SARVAM-X (solo)" },
  { stat: "VP", label: "ALL student clubs" },
  { stat: "4th", label: "Mathematics Challenge 2024 (State Level)" },
  { stat: "LIVE", label: "NEXUS used by my college for coding events" },
];

export const PROJECTS: Project[] = [
  {
    id: "sarvam-x",
    runId: "EXP-01",
    title: "SARVAM-X",
    shortTitle: "SARVAM-X",
    subtitle: "Solo-built AI Learning & Security Platform",
    liveUrl: "https://sarvam-x.vercel.app/",
    liveStatus: "live",
    githubUrl: `${GITHUB_BASE}/SARVAM-X`,
    thumbnail: "/projects/sarvam-x.webp",
    accentColor: "#F97316",
    category: ["AI-ML", "Full-Stack"],
    flagship: true,
    badge: "SOLO BUILD · 94 COMMITS",
    ownershipNote: "Solo-built across 94 commits",
    problem:
      "AI learning and security tools are scattered; students have no single place.",
    build:
      "An AI learning and security platform built solo across 94 commits, combining the SARVAM Cognitive Suite with TRINETRA Secure Sentinel. Includes modules for fake-news detection and code vulnerability scanning.",
    result: "Live deployed, solo-built across 94 commits.",
    tags: ["Artificial Intelligence", "Machine Learning", "Security"],
    skillsUsed: [
      "Python",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Google Gemini API",
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Git",
      "GitHub",
    ],
    metrics: [
      { label: "Mode", value: "Solo" },
      { label: "Commits", value: "94" },
      { label: "Status", value: "Live" },
    ],
    sparkline: [12, 24, 21, 38, 49, 62, 74, 83, 94],
  },
  {
    id: "examguard",
    runId: "EXP-02",
    title: "ExamGuard",
    shortTitle: "ExamGuard",
    subtitle: "AI Exam Portal",
    liveUrl: "https://examnew-phi.vercel.app/",
    liveStatus: "live",
    githubUrl: `${GITHUB_BASE}/ExamGuard`,
    thumbnail: "/projects/examguard.webp",
    accentColor: "#F5EAD6",
    category: ["AI-ML", "Full-Stack"],
    badge: "LIVE DEPLOYED",
    ownershipNote: "AI exam portal and monitoring project",
    problem:
      "Fair, supervised workflows for online examinations are hard.",
    build:
      "An AI-based exam portal and monitoring project for online examinations, built to support fair, supervised exam workflows for students and institutions.",
    result: "Live deployed AI exam portal.",
    tags: ["Artificial Intelligence", "Web"],
    skillsUsed: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Artificial Intelligence",
      "Git",
      "GitHub",
    ],
    metrics: [
      { label: "Focus", value: "AI Exams" },
      { label: "Workflow", value: "Supervised" },
      { label: "Status", value: "Live" },
    ],
    sparkline: [10, 18, 28, 34, 42, 48, 56, 61, 70],
  },
  {
    id: "universal-health-qr",
    runId: "EXP-03",
    title: "Universal Health QR",
    shortTitle: "Health QR",
    subtitle: "Digital Healthcare Identity",
    liveUrl: "https://universal-health-qr.vercel.app/",
    liveStatus: "updating",
    githubUrl: `${GITHUB_BASE}/Universal-Health-QR`,
    accentColor: "#D4A373",
    category: ["Full-Stack", "Community"],
    badge: "DEMO UPDATING",
    ownershipNote: "Digital healthcare identity system",
    problem:
      "Essential health information is hard to retrieve exactly when it is needed most.",
    build:
      "A QR-based digital healthcare identity system for accessing and sharing health information, designed to make essential health information easier to retrieve when it is needed most.",
    result: "Source on GitHub; live Vercel demo currently updating.",
    tags: ["Digital Healthcare", "QR"],
    skillsUsed: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Git",
      "GitHub",
    ],
    metrics: [
      { label: "Access", value: "QR Code" },
      { label: "Domain", value: "Healthcare" },
      { label: "Status", value: "Updating" },
    ],
    sparkline: [8, 16, 20, 32, 36, 44, 52, 60, 64],
  },
  {
    id: "ayurctms",
    runId: "EXP-04",
    title: "AyurCTMS",
    shortTitle: "AyurCTMS",
    subtitle: "Ayurveda Clinical Trial Management System",
    liveUrl: "https://ayurctms.vercel.app/",
    liveStatus: "live",
    githubUrl: `${GITHUB_BASE}/SIH`,
    thumbnail: "/projects/ayurctms.webp",
    accentColor: "#FB923C",
    category: ["Full-Stack", "Community"],
    badge: "TEAM PROJECT — SMART INDIA HACKATHON",
    ownershipNote: "Team project built for Smart India Hackathon",
    problem:
      "Ayurveda clinical trial workflows had no dedicated management system.",
    build:
      "A clinical trial management system for Ayurveda research workflows, built with Next.js, FastAPI, TypeScript and Supabase as part of a Smart India Hackathon team.",
    result: "Live deployed, Smart India Hackathon team project.",
    tags: ["Next.js", "FastAPI", "TypeScript", "Supabase"],
    skillsUsed: [
      "Python",
      "TypeScript",
      "React",
      "Next.js",
      "FastAPI",
      "Tailwind CSS",
      "Supabase",
      "Git",
      "GitHub",
    ],
    metrics: [
      { label: "Mode", value: "Team (SIH)" },
      { label: "Backend", value: "FastAPI" },
      { label: "Status", value: "Live" },
    ],
    sparkline: [14, 22, 30, 41, 47, 53, 66, 72, 78],
  },
];

export const NEXUS_SPOTLIGHT = {
  runId: "FLAGSHIP · CO-DEVELOPED",
  heading: "NEXUS — The platform my college runs its coding events on",
  copy: "I co-developed NEXUS, a full-stack examination platform now used in college coding events for BE, BCA and BBA students at Rathinam Institute of Technology. It features role-based dashboards, WASM-based client-side code execution, Supabase live sync and a serverless architecture. Sunstone & Rathinam recognized the work in their 'Celebrating Student Success' feature.",
  note: "Co-developed with Prahlad Bhat — built for real campus coding events.",
  chips: [
    "Role-based dashboards",
    "WASM code execution",
    "Supabase live sync",
    "Serverless",
    "Used by BE / BCA / BBA students",
  ],
  highlights: [
    { label: "Adoption", value: "BE / BCA / BBA", detail: "College coding events" },
    { label: "Execution", value: "WASM", detail: "Client-side code runner" },
    { label: "Sync", value: "Supabase", detail: "Live state updates" },
    { label: "Recognition", value: "Featured", detail: "Sunstone & Rathinam" },
  ],
};

export const LEADERSHIP = [
  {
    role: "Vice President — All Student Clubs",
    org: "Rathinam Institute of Technology, Bengaluru",
    period: "2026–Present",
    badge: "CURRENT",
    description:
      "The single Vice President for every student club on campus — leading and coordinating activities across all clubs, including events, teams and student initiatives.",
  },
  {
    role: "Tech Club Member",
    org: "Rathinam Institute of Technology, Bengaluru",
    period: "First Year",
    badge: "ORIGIN",
    description:
      "Started as a Tech Club member in my first year; grew into leading all clubs by my second.",
  },
];

export const ACHIEVEMENTS = [
  {
    rank: "4TH",
    rankLabel: "STATE LEVEL",
    title: "Mathematics Challenge 2024",
    detail: "Team Captain, among 26 teams across the state.",
    accent: "amber",
  },
  {
    rank: "3RD",
    rankLabel: "CAMPUS PODIUM",
    title: "Numeronica Mathematics Competition",
    detail: "Rathinam Institute of Technology, 2026.",
    accent: "amber",
  },
  {
    rank: "★",
    rankLabel: "FEATURED",
    title: "Sunstone & Rathinam Recognition",
    detail:
      "Featured in 'Celebrating Student Success' for co-developing the NEXUS examination platform.",
    accent: "orange",
  },
];

export const CERTIFICATIONS = [
  {
    name: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle",
    detail: "Scored 98% · Dec 2026 · Valid until Dec 2028",
    highlight: true,
  },
  {
    name: "Gemini for Bharat Challenge — Certificate of Participation",
    issuer: "Sattva Human with Google for Education",
    detail: "Participation",
    highlight: false,
  },
  {
    name: "Data Literacy & E-Commerce Analytics",
    issuer: "EMPI B-School",
    detail: "85% · 2024",
    highlight: false,
  },
  {
    name: "National Space Day Quiz 2026",
    issuer: "ISRO / MyGov",
    detail: "Participation",
    highlight: false,
  },
  {
    name: "Cyber Security Workshop",
    issuer: "Thetechunique Academy",
    detail: "2025",
    highlight: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "Data & AI",
    label: "Programming, Data & AI",
    skills: [
      { name: "Python", projects: ["sarvam-x", "ayurctms"] },
      { name: "NumPy", projects: [] },
      { name: "pandas", projects: [] },
      { name: "scikit-learn", note: "foundational", projects: [] },
      { name: "Artificial Intelligence", projects: ["sarvam-x", "examguard"] },
      { name: "Machine Learning", projects: ["sarvam-x"] },
      { name: "Generative AI", projects: ["sarvam-x"] },
      { name: "Google Gemini API", projects: ["sarvam-x"] },
    ],
  },
  {
    id: "Web",
    label: "Web & Frameworks",
    skills: [
      { name: "HTML", projects: ["examguard", "universal-health-qr"] },
      { name: "CSS", projects: ["examguard", "universal-health-qr"] },
      { name: "JavaScript", projects: ["sarvam-x", "examguard", "universal-health-qr"] },
      { name: "TypeScript", projects: ["sarvam-x", "ayurctms"] },
      { name: "React", projects: ["sarvam-x", "examguard", "universal-health-qr", "ayurctms"] },
      { name: "Next.js", projects: ["sarvam-x", "ayurctms"] },
      { name: "FastAPI", projects: ["ayurctms"] },
      { name: "Tailwind CSS", projects: ["sarvam-x", "universal-health-qr", "ayurctms"] },
    ],
  },
  {
    id: "Platforms",
    label: "Platforms & Tools",
    skills: [
      { name: "Supabase", projects: ["ayurctms"] },
      { name: "Firebase", projects: [] },
      { name: "Oracle Cloud Infrastructure", projects: [] },
      { name: "Git", projects: ["sarvam-x", "examguard", "universal-health-qr", "ayurctms"] },
      { name: "GitHub", projects: ["sarvam-x", "examguard", "universal-health-qr", "ayurctms"] },
    ],
  },
];

export const ABOUT = {
  paragraphs: [
    "I'm a third-semester Data Science student (VTU 2025 Scheme) at Rathinam Institute of Technology, Bengaluru, focused on Artificial Intelligence, Machine Learning and building real products.",
    "My strongest proof of work is NEXUS — a full-stack examination platform I co-developed that my college now uses for coding events across BE, BCA and BBA students, and that Sunstone & Rathinam recognized in their 'Celebrating Student Success' feature.",
    "Outside code, I'm the Vice President for all student clubs at my institute — one VP coordinating every club's events, teams and student initiatives. I like problems where data, AI and people meet, and I ship things people can actually open and use.",
  ],
  quickFacts: [
    { label: "Program", value: "III Semester, Data Science (VTU 2025 Scheme)" },
    { label: "Base", value: "Bengaluru, Karnataka" },
    { label: "Leadership", value: "Vice President — All Student Clubs" },
    { label: "Certification", value: "Oracle AI Foundations Associate (98%)" },
    { label: "Focus", value: "AI · ML · Data Science · Product Building" },
  ],
  buildLoop: [
    { step: "01", title: "Define", desc: "Spot a real campus or user problem worth solving." },
    { step: "02", title: "Build", desc: "Combine data, AI and clean full-stack architecture." },
    { step: "03", title: "Ship", desc: "Deploy live so people can actually open and use it." },
    { step: "04", title: "Learn", desc: "Iterate from real usage, feedback and commits." },
  ],
};

export const EDUCATION = {
  institution: "Rathinam Institute of Technology, Bengaluru",
  degree: "III Semester Undergraduate — Data Science (VTU 2025 Scheme)",
  focus: "Artificial Intelligence, Machine Learning, Data Science",
  cgpa: "8.15/10",
  semesters: [
    { label: "Semester 1 SGPA", value: "7.65" },
    { label: "Semester 2 SGPA", value: "8.65" },
  ],
  bestMarks: [
    { subject: "Project-Based Learning", score: 98 },
    { subject: "Python Programming", score: 91 },
    { subject: "Communication Skills", score: 90 },
  ],
};

export const CONTACT = {
  heading: "Let's build something crazy.",
  copy: "I'm open to internships, hackathon teams, open-source collaboration and interesting AI/Data Science projects. The fastest way to reach me is email.",
  footerLine:
    "© 2026 Meet Ukani · Built with Next.js, Tailwind CSS & too much curiosity · Bengaluru, India",
};

export const TERMINAL_PROMPTS: TerminalPrompt[] = [
  {
    id: "who",
    label: "Who is Meet?",
    query: "whoami --verbose",
    answer: [
      "Name: Meet Ukani",
      "Role: III Semester Data Science undergrad (VTU 2025 Scheme)",
      "Campus: Rathinam Institute of Technology, Bengaluru",
      "Leadership: Vice President, All Student Clubs (2026–Present)",
      "Focus: Artificial Intelligence, Machine Learning, Data Science, shipping real products",
    ],
  },
  {
    id: "projects",
    label: "Show projects",
    query: "ls --experiments",
    answer: [
      "[EXP-01] SARVAM-X (SOLO · 94 commits) → https://sarvam-x.vercel.app/",
      "[EXP-02] ExamGuard (AI Exam Portal) → https://examnew-phi.vercel.app/",
      "[EXP-03] Universal Health QR (Healthcare ID) → Demo updating · https://github.com/meetukani34-prog/Universal-Health-QR",
      "[EXP-04] AyurCTMS (TEAM PROJECT · SIH) → https://ayurctms.vercel.app/",
      "[FEATURED] NEXUS (CO-DEVELOPED) → Used for BE / BCA / BBA coding events",
    ],
  },
  {
    id: "achievements",
    label: "Achievements?",
    query: "cat achievements.log",
    answer: [
      "4th Place — Mathematics Challenge 2024 (State Level), Team Captain, 26 teams",
      "3rd Place — Numeronica mathematics competition, Rathinam Institute of Technology, 2026",
      "Featured — Sunstone & Rathinam 'Celebrating Student Success' for co-developing NEXUS",
      "Oracle Certified AI Foundations Associate — Scored 98% (Dec 2026, valid until Dec 2028)",
    ],
  },
  {
    id: "academics",
    label: "Grades & Skills?",
    query: "cat academics.json",
    answer: [
      "CGPA: 8.15/10 (Sem 1 SGPA: 7.65 · Sem 2 SGPA: 8.65)",
      "Best Sem 2: Project-Based Learning 98 · Python 91 · Communication Skills 90",
      "Data & AI: Python, NumPy, pandas, scikit-learn (foundational), Gemini API, GenAI",
      "Web: React, Next.js, TypeScript, FastAPI, Tailwind CSS, Supabase, Firebase",
    ],
  },
  {
    id: "contact",
    label: "How to contact?",
    query: "contact --channels",
    answer: [
      "Email: meet.ukani01@gmail.com (fastest way to reach me)",
      `GitHub: ${GITHUB_BASE}`,
      `LinkedIn: ${LINKEDIN_URL}`,
      "Status: Open to internships, hackathon teams & open-source collaboration",
    ],
  },
];
