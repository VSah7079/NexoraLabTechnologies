export type InternshipCategory =
  | "Engineering"
  | "AI & Data"
  | "Design & Creative"
  | "Marketing & Ads"
  | "Cloud, QA & Security"
  | "Business & Operations";

export interface InternshipRole {
  id: string;
  title: string;
  category: InternshipCategory;
  duration: string;
  mode: string;
  skills: string[];
  summary: string;
  stipend: "Unpaid";
  perks: string;
}

export const INTERNSHIP_CATEGORIES: ("All" | InternshipCategory)[] = [
  "All",
  "Engineering",
  "AI & Data",
  "Design & Creative",
  "Marketing & Ads",
  "Cloud, QA & Security",
  "Business & Operations",
];

export const INTERNSHIP_ROLES: InternshipRole[] = [
  // Software & Engineering
  {
    id: "frontend-dev",
    title: "Frontend Developer Intern",
    category: "Engineering",
    duration: "1–3 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    summary: "Build responsive UI screens, reusable components, and smooth animations for live agency websites and web apps.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "backend-dev",
    title: "Backend Developer Intern",
    category: "Engineering",
    duration: "1–3 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    summary: "Design clean REST APIs, database schemas, authentication flows, and server integrations with senior mentors.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "fullstack-dev",
    title: "Full-Stack Web Developer Intern (MERN)",
    category: "Engineering",
    duration: "2–6 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["React", "Node.js", "MongoDB", "Next.js"],
    summary: "Work end-to-end across frontend interfaces, APIs, dashboards, and deployments on real client-grade projects.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "mobile-app-dev",
    title: "Mobile App Developer Intern (Flutter / React Native)",
    category: "Engineering",
    duration: "2–3 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["Flutter", "React Native", "Firebase", "REST APIs"],
    summary: "Create polished Android & iOS mobile screens, state management flows, and API integrations for real apps.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "java-dev",
    title: "Java / Spring Boot Developer Intern",
    category: "Engineering",
    duration: "2–3 Months",
    mode: "Remote",
    skills: ["Java", "Spring Boot", "SQL", "OOP"],
    summary: "Assist in building scalable backend services, CRUD modules, unit tests, and database integrations in Java.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "python-dev",
    title: "Python & Automation Developer Intern",
    category: "Engineering",
    duration: "1–3 Months",
    mode: "Remote",
    skills: ["Python", "FastAPI", "Scripting", "Webhooks"],
    summary: "Build automation scripts, lightweight APIs, data scrapers, and workflow integrations for internal studio tools.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "wordpress-web-dev",
    title: "WordPress / Web Designer Intern",
    category: "Engineering",
    duration: "1–2 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["WordPress", "HTML/CSS", "Elementor", "Speed Optimization"],
    summary: "Craft business websites, landing pages, SEO-ready layouts, and responsive mobile tweaks for local & global clients.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },

  // AI & Data
  {
    id: "ai-ml",
    title: "AI / Machine Learning Intern",
    category: "AI & Data",
    duration: "2–3 Months",
    mode: "Remote",
    skills: ["Python", "Scikit-learn", "LLMs", "APIs"],
    summary: "Prototype practical ML workflows, evaluation pipelines, and AI-powered features for career and business tools.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "genai-prompt",
    title: "Generative AI & Prompt Engineering Intern",
    category: "AI & Data",
    duration: "1–3 Months",
    mode: "Remote",
    skills: ["Gemini / OpenAI", "Prompt Design", "RAG", "Automation"],
    summary: "Design structured prompts, AI chatbots, WhatsApp automations, and content workflows for modern web products.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "data-science",
    title: "Data Science & Analytics Intern",
    category: "AI & Data",
    duration: "2–3 Months",
    mode: "Remote",
    skills: ["Python", "SQL", "Excel", "Power BI"],
    summary: "Clean datasets, build executive dashboards, uncover campaign insights, and turn raw data into crisp reports.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },

  // Design & Creative
  {
    id: "ui-ux",
    title: "UI/UX Product Designer Intern",
    category: "Design & Creative",
    duration: "1–3 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    summary: "Design clean user flows, mobile & web mockups, clickable Figma prototypes, and pixel-sharp SaaS interfaces.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "graphic-design",
    title: "Graphic Designer Intern",
    category: "Design & Creative",
    duration: "1–3 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["Canva", "Photoshop", "Illustrator", "Brand Creatives"],
    summary: "Create scroll-stopping social media posts, ad banners, pitch decks, thumbnails, and brand identity assets.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "video-editing",
    title: "Video Editor & Reels Creator Intern",
    category: "Design & Creative",
    duration: "1–3 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["Premiere Pro", "CapCut", "After Effects", "Short-Form Reels"],
    summary: "Edit high-retention Instagram Reels, YouTube Shorts, product demos, and motion captions for brand campaigns.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },

  // Digital Marketing & Ads
  {
    id: "digital-marketing",
    title: "Digital Marketing Intern",
    category: "Marketing & Ads",
    duration: "1–3 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["Meta Ads", "Google Ads", "Analytics", "Funnels"],
    summary: "Learn end-to-end digital growth — campaign planning, audience targeting, lead tracking, and weekly performance reporting.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "seo-intern",
    title: "SEO & Content Growth Intern",
    category: "Marketing & Ads",
    duration: "1–3 Months",
    mode: "Remote",
    skills: ["Keyword Research", "On-Page SEO", "Search Console", "Local SEO"],
    summary: "Run keyword audits, optimize meta tags & blogs, support Google Business Profile growth, and track rankings.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "performance-ads",
    title: "Performance Ads Intern (Google & Meta)",
    category: "Marketing & Ads",
    duration: "1–3 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["Facebook Ads", "Instagram Ads", "Google Search Ads", "ROAS"],
    summary: "Assist in setting up ad creatives, A/B testing copy, analyzing CPC/CPL metrics, and optimizing lead funnels.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "social-media",
    title: "Social Media Manager Intern",
    category: "Marketing & Ads",
    duration: "1–3 Months",
    mode: "Remote",
    skills: ["Instagram", "LinkedIn", "Content Calendar", "Copywriting"],
    summary: "Plan weekly content calendars, draft engaging captions, monitor community DMs, and grow organic reach.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },

  // Cloud, QA & Security
  {
    id: "qa-testing",
    title: "Software Testing & QA Intern",
    category: "Cloud, QA & Security",
    duration: "1–3 Months",
    mode: "Remote",
    skills: ["Manual Testing", "Test Cases", "Bug Reporting", "Postman"],
    summary: "Write clear test plans, verify API & mobile edge cases, log reproducible bugs, and raise product reliability.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps Intern",
    category: "Cloud, QA & Security",
    duration: "2–3 Months",
    mode: "Remote",
    skills: ["AWS / Vercel", "Docker", "GitHub Actions", "Linux"],
    summary: "Learn real deployment pipelines, CI/CD automation, DNS/SSL setup, monitoring, and environment hardening.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Analyst Intern",
    category: "Cloud, QA & Security",
    duration: "2–3 Months",
    mode: "Remote",
    skills: ["OWASP Top 10", "Web Security", "Auditing", "Networking"],
    summary: "Perform basic web vulnerability checklists, review headers/auth hygiene, and document practical security fixes.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },

  // Business & Operations
  {
    id: "business-development",
    title: "Business Development & Sales Intern",
    category: "Business & Operations",
    duration: "1–3 Months",
    mode: "Remote / Hybrid (Siwan)",
    skills: ["Lead Gen", "Client Pitching", "CRM", "Communication"],
    summary: "Research prospective businesses, prepare outreach messages & proposals, and support client onboarding calls.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "product-project-mgmt",
    title: "Product & Project Management Intern",
    category: "Business & Operations",
    duration: "1–3 Months",
    mode: "Remote",
    skills: ["Notion / Jira", "Roadmaps", "User Stories", "Coordination"],
    summary: "Coordinate sprints, maintain task boards, gather feature requirements, and keep delivery milestones on track.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "hr-talent",
    title: "HR & Talent Acquisition Intern",
    category: "Business & Operations",
    duration: "1–3 Months",
    mode: "Remote",
    skills: ["Screening", "Onboarding", "Communication", "LinkedIn"],
    summary: "Assist with screening applicant resumes, scheduling interviews, preparing offer letters, and intern onboarding.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
  {
    id: "content-writer",
    title: "Content & Technical Writer Intern",
    category: "Business & Operations",
    duration: "1–3 Months",
    mode: "Remote",
    skills: ["Blog Writing", "Copywriting", "SEO Basics", "Docs"],
    summary: "Write crisp tech blogs, website copy, social scripts, case studies, and developer guides for NexoraLab.",
    stipend: "Unpaid",
    perks: "Offer Letter + Certificate",
  },
];

export const INTERNSHIP_DURATIONS = [
  "1 Month (4 Weeks)",
  "2 Months (8 Weeks)",
  "3 Months (12 Weeks)",
  "6 Months (Extended)",
];

export const INTERNSHIP_MODES = [
  "Remote (Work From Home)",
  "Hybrid (Siwan HQ + Remote)",
  "In-Office (Siwan, Bihar)",
];

export const INTERNSHIP_STEPS = [
  {
    step: "01",
    title: "Apply Online",
    desc: "Pick your preferred role, share your college & skills, and submit the form in under 2 minutes.",
  },
  {
    step: "02",
    title: "Quick Screening",
    desc: "Our team reviews your profile and reaches out via email or WhatsApp within 24–48 hours.",
  },
  {
    step: "03",
    title: "Offer Letter",
    desc: "Selected candidates receive an official verified NexoraLab Internship Offer Letter (PDF).",
  },
  {
    step: "04",
    title: "Project & Certificate",
    desc: "Work on guided real-world tasks and earn a verified Completion Certificate (plus LoR for top performers).",
  },
];

export const INTERNSHIP_FAQS = [
  {
    q: "Are these internships paid or unpaid?",
    a: "All current internship cohorts at NexoraLab Technologies are strictly Unpaid, learning-focused programs designed for students and freshers to gain hands-on agency experience. No registration fee is charged.",
  },
  {
    q: "Will I receive an Offer Letter and Certificate?",
    a: "Yes. Every selected candidate receives an official digital Offer Letter at onboarding, and a verified Completion Certificate upon successfully finishing the assigned tasks and duration. Top performers also receive a Letter of Recommendation (LoR).",
  },
  {
    q: "Can I do this internship alongside my college classes?",
    a: "Yes. Most roles offer flexible remote hours (around 2–4 hours/day), making them suitable for B.Tech, BCA, MCA, B.Sc, BBA, MBA, Diploma, and self-taught learners. We also support college NOC/academic credit letters if needed.",
  },
  {
    q: "Do I need prior work experience to apply?",
    a: "No prior company experience is required. Basics of your chosen domain, a willingness to learn, and consistency matter most. Even a small college or practice project link is a plus.",
  },
  {
    q: "How do I know if I'm selected?",
    a: "Our HR/engineering team reviews every application and responds at your provided email and WhatsApp number within 24–48 working hours.",
  },
];
