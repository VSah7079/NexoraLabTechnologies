import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import SEO from "@/components/common/SEO";
import {
  HiBriefcase,
  HiMapPin,
  HiClock,
  HiArrowRight,
  HiRocketLaunch,
  HiHeart,
  HiCheckCircle,
  HiEnvelope,
  HiSparkles,
  HiXMark,
  HiMagnifyingGlass,
  HiCurrencyDollar,
  HiShieldCheck,
  HiAcademicCap,
  HiCodeBracket,
  HiUserGroup,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { toast } from "react-toastify";
import { contentService } from "@/services/content.service";
import { formsService } from "@/services/forms.service";

interface JobPosition {
  id: number | string;
  title: string;
  department: "Internships" | "Engineering" | "AI & Data" | "Design" | "Business";
  location: string;
  type: string;
  experience: string;
  salary: string;
  tags: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  perks: string[];
}

const internshipPositions: JobPosition[] = [
  {
    id: 101,
    title: "Full-Stack Web Development Intern (React & Node.js)",
    department: "Internships",
    location: "Siwan, Bihar / Remote",
    type: "Internship (3–6 Mos)",
    experience: "Fresher / Final Year",
    salary: "₹10,000 - ₹18,000/mo Stipend + PPO",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Git"],
    description:
      "Work directly inside an agile engineering pod shipping live client web portals, SaaS dashboards, and REST APIs under senior code review.",
    responsibilities: [
      "Build responsive UI components in React 19, TypeScript, and Tailwind CSS.",
      "Develop REST endpoints and database queries using Node.js, Express, and PostgreSQL/MongoDB.",
      "Participate in daily standups, PR reviews, and bi-weekly sprint demos.",
      "Write clean modular code and fix UI/API bugs across staging deployments.",
    ],
    requirements: [
      "Strong fundamentals in HTML, CSS, JavaScript/TypeScript, and React.",
      "2+ personal or academic projects hosted on GitHub or live demo links.",
      "Available 20–40 hrs/week for a 3-month or 6-month cohort.",
    ],
    perks: [
      "Performance Stipend + Full-Time PPO Conversion Path",
      "Real Production Client Project Experience",
      "Verified Internship Certificate & Letter of Recommendation",
      "Weekly 1-on-1 Code Reviews with Principal Architects",
    ],
  },
  {
    id: 102,
    title: "Mobile App Development Intern (Flutter / React Native)",
    department: "Internships",
    location: "Siwan, Bihar / Remote",
    type: "Internship (3–6 Mos)",
    experience: "Fresher / Final Year",
    salary: "₹10,000 - ₹16,000/mo Stipend + PPO",
    tags: ["Flutter", "Dart", "React Native", "Firebase", "REST APIs", "Mobile UI"],
    description:
      "Join our mobile studio to build smooth cross-platform iOS and Android interfaces, offline state flows, and push notification integrations.",
    responsibilities: [
      "Translate Figma mobile screens into pixel-perfect Flutter or React Native views.",
      "Integrate REST APIs, authentication tokens, and Firebase Cloud Messaging.",
      "Debug layout issues and optimize smooth scrolling across Android & iOS devices.",
    ],
    requirements: [
      "Hands-on practice with Flutter (Dart) or React Native mobile development.",
      "Basic understanding of JSON APIs, state management, and Git workflows.",
      "Link to GitHub repositories or APK/Expo demo builds.",
    ],
    perks: [
      "Monthly Stipend + Full-Time Associate Developer Offer",
      "Exposure to Live Play Store & App Store Releases",
      "Official Experience Certificate & Architecture Mentorship",
      "Flexible Remote / Hybrid Siwan Hub Options",
    ],
  },
  {
    id: 103,
    title: "AI & Python Backend Engineering Intern",
    department: "Internships",
    location: "Siwan, Bihar / Remote",
    type: "Internship (3–6 Mos)",
    experience: "Fresher / Final Year",
    salary: "₹10,000 - ₹18,000/mo Stipend + PPO",
    tags: ["Python", "FastAPI", "PostgreSQL", "LLM APIs", "Vector Search", "Docker"],
    description:
      "Assist our backend & AI team in building scalable Python microservices, automated workflow integrations, and document processing pipelines.",
    responsibilities: [
      "Write clean FastAPI endpoints with Pydantic schemas and async validation.",
      "Build structured prompt workflows and retrieval helpers over client documents.",
      "Containerize Python services cleanly with Docker and write pytest suites.",
    ],
    requirements: [
      "Solid Python 3 programming fundamentals and familiarity with REST APIs.",
      "Basic knowledge of SQL/NoSQL databases and API authentication.",
      "Strong analytical problem-solving mindset and GitHub project samples.",
    ],
    perks: [
      "Live Production Microservice Experience + Stipend",
      "Cloud API & LLM Sandbox Credits Covered",
      "Verified Internship Certificate & LoR",
      "Priority Pre-Placement Interview for Full-Time Roles",
    ],
  },
  {
    id: 104,
    title: "UI/UX Product Design Intern (Figma & Design Systems)",
    department: "Internships",
    location: "Siwan, Bihar / Remote",
    type: "Internship (3–6 Mos)",
    experience: "Fresher / Final Year",
    salary: "₹8,000 - ₹14,000/mo Stipend + PPO",
    tags: ["Figma", "Wireframing", "Prototyping", "Design Systems", "UI/UX"],
    description:
      "Design modern web portals, SaaS dashboards, and mobile user journeys alongside senior product designers and frontend developers.",
    responsibilities: [
      "Create user flows, low-fidelity wireframes, and responsive Figma mockups.",
      "Maintain reusable component variants, auto-layout frames, and style tokens.",
      "Collaborate directly with frontend developers during UI QA handoffs.",
    ],
    requirements: [
      "Proficiency in Figma (Auto-Layout, Components, Prototyping).",
      "Design portfolio on Behance, Dribbble, or Figma showcase link.",
      "Clean sense of typography, spacing hierarchy, and mobile usability.",
    ],
    perks: [
      "Ship Real Commercial Websites & Apps into Your Portfolio",
      "Monthly Stipend + Full-Time Designer PPO Opportunity",
      "Official Completion Certificate & LoR",
      "Direct Design Critique Sessions with Senior Leads",
    ],
  },
  {
    id: 105,
    title: "Cloud, DevOps & QA Automation Intern",
    department: "Internships",
    location: "Siwan, Bihar / Remote",
    type: "Internship (3–6 Mos)",
    experience: "Fresher / Final Year",
    salary: "₹8,000 - ₹15,000/mo Stipend + PPO",
    tags: ["Linux", "Docker", "AWS Basics", "GitHub Actions", "Playwright QA"],
    description:
      "Learn real-world deployment automation, automated regression testing, API testing, and cloud uptime monitoring across agency projects.",
    responsibilities: [
      "Write end-to-end automated browser test scripts with Playwright/Postman.",
      "Help maintain Dockerfiles, Nginx configs, and CI/CD test workflows.",
      "Document QA defect reports with clear reproduction steps for devs.",
    ],
    requirements: [
      "Comfort with Linux CLI, Git workflows, and basic HTTP/API debugging.",
      "Interest in QA engineering, automation testing, or cloud infrastructure.",
      "Final-year B.Tech / BCA / MCA or recent CS graduate.",
    ],
    perks: [
      "Hands-On AWS, Docker & CI/CD Training on Real Systems",
      "Monthly Stipend + Full-Time QA/DevOps PPO Path",
      "Verified Internship Certificate & LoR",
      "Mentorship from Certified Cloud Architects",
    ],
  },
  {
    id: 106,
    title: "Digital Marketing, SEO & Agency Growth Intern",
    department: "Internships",
    location: "Siwan, Bihar / Hybrid",
    type: "Internship (2–4 Mos)",
    experience: "Fresher / Graduate",
    salary: "₹6,000 - ₹12,000/mo Stipend + PPO",
    tags: ["Technical SEO", "Content Strategy", "LinkedIn Growth", "Analytics"],
    description:
      "Support NexoraLab's marketing and agency outreach through SEO audits, B2B case study content, LinkedIn campaigns, and conversion tracking.",
    responsibilities: [
      "Perform on-page technical SEO audits and keyword research for client sites.",
      "Draft crisp technical blog posts, case study summaries, and social updates.",
      "Track organic search metrics and campaign performance via Search Console.",
    ],
    requirements: [
      "Strong written English communication and digital research skills.",
      "Basic familiarity with SEO concepts, social content, or Google Analytics.",
      "High curiosity to learn SaaS & software agency B2B marketing.",
    ],
    perks: [
      "Learn High-Demand B2B Software Marketing & SEO",
      "Stipend + Performance Bonus Incentives",
      "Verified Experience Certificate & Recommendation Letter",
      "Direct Mentorship from Agency Growth Leads",
    ],
  },
];

const openPositions: JobPosition[] = [
  ...internshipPositions,
  {
    id: 1,
    title: "Lead Full-Stack Architect (React 19 & Node.js)",
    department: "Engineering",
    location: "Siwan, Bihar / Remote",
    type: "Full-Time",
    experience: "5+ Years",
    salary: "₹18 - ₹32 LPA / Commensurate with skill",
    tags: ["React 19", "Next.js 16", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    description:
      "Direct technical architecture, code standards, and microservices design across high-concurrency custom client applications.",
    responsibilities: [
      "Architect and scale modular full-stack web applications sustaining high concurrent throughput.",
      "Lead technical design reviews, database indexing strategies, and API contracts.",
      "Mentor senior, mid-level, and intern developers with clean TypeScript standards.",
      "Collaborate directly with clients and solutions architects during sprint planning.",
    ],
    requirements: [
      "5+ years of production experience building high-scale React, Next.js, and Node.js systems.",
      "Deep mastery of PostgreSQL, Redis caching, Docker containerization, and AWS cloud.",
      "Proven track record of designing fault-tolerant REST and GraphQL architectures.",
      "Strong communication skills and proactive technical leadership.",
    ],
    perks: [
      "Top-tier compensation + Annual Performance Bonus",
      "100% Remote flexibility with home office gear allowance",
      "Full Health Insurance coverage for you and family",
      "Annual AWS / Cloud certification budget",
    ],
  },
  {
    id: 2,
    title: "Senior AI & LLM Systems Engineer",
    department: "AI & Data",
    location: "Siwan, Bihar / Remote",
    type: "Full-Time",
    experience: "3+ Years",
    salary: "₹16 - ₹28 LPA",
    tags: ["Python", "FastAPI", "OpenAI / Claude API", "pgvector", "Pinecone", "PyTorch"],
    description:
      "Engineer production RAG workflows, document automation APIs, and bespoke enterprise AI integrations for agency clients.",
    responsibilities: [
      "Develop low-latency Python/FastAPI microservices for document OCR and workflow automation.",
      "Engineer vector search pipelines with hybrid BM25 + cosine similarity indexing.",
      "Optimize model latency, cost efficiency, and prompt reliability in production.",
    ],
    requirements: [
      "3+ years of experience with Python, FastAPI, and backend AI integration.",
      "Hands-on production expertise with vector databases (Pinecone, pgvector, Qdrant).",
      "Strong grounding in evaluation benchmarks, API security, and async Python.",
    ],
    perks: [
      "Cloud GPU & API sandbox credits covered",
      "Remote-friendly engineering culture",
      "Health insurance & performance bonus",
      "Work directly across diverse client AI builds",
    ],
  },
  {
    id: 3,
    title: "Principal UI/UX & Product Designer (Figma Systems)",
    department: "Design",
    location: "Remote / Siwan Hybrid",
    type: "Full-Time",
    experience: "4+ Years",
    salary: "₹12 - ₹22 LPA",
    tags: ["Figma", "Design Systems", "SaaS UX", "Prototyping", "Design Tokens"],
    description:
      "Lead product discovery wireframes, enterprise SaaS design systems, and responsive mobile UI designs across international client accounts.",
    responsibilities: [
      "Conduct UX research and produce interactive Figma prototypes for web & mobile apps.",
      "Maintain comprehensive Figma token libraries and developer handoff specs.",
      "Partner closely with engineering squads to ensure pixel-accurate implementation.",
    ],
    requirements: [
      "4+ years designing shipped B2B SaaS, FinTech, or consumer mobile products.",
      "Mastery of Figma variables, component architecture, and responsive grids.",
      "Portfolio showcasing clear problem-solving and clean visual craft.",
    ],
    perks: [
      "Apple hardware & Adobe/Figma tooling provided",
      "Flexible schedule & remote freedom",
      "Comprehensive health benefits",
    ],
  },
  {
    id: 4,
    title: "Cloud Infrastructure & DevOps Architect (AWS / K8s)",
    department: "Engineering",
    location: "Remote",
    type: "Full-Time",
    experience: "4+ Years",
    salary: "₹16 - ₹26 LPA",
    tags: ["AWS EKS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "CI/CD"],
    description:
      "Architect zero-downtime cloud infrastructure, automated CI/CD pipelines, and observability stacks for multi-tenant enterprise platforms.",
    responsibilities: [
      "Provision multi-region AWS clusters using Terraform and Infrastructure as Code.",
      "Build blue/green CI/CD pipelines with GitHub Actions and automated security checks.",
      "Monitor uptime, error telemetry, and cloud cost optimization with Prometheus & Grafana.",
    ],
    requirements: [
      "4+ years managing Kubernetes and Docker in production environments.",
      "Strong scripting in Bash/Python and solid VPC/SSL/IAM security knowledge.",
      "Deep experience with AWS (EKS, RDS, S3, CloudFront, Route53).",
    ],
    perks: [
      "AWS & Kubernetes exam vouchers covered 100%",
      "Remote work stipend and ergonomic equipment",
      "Competitive compensation + reliability bonus",
    ],
  },
  {
    id: 5,
    title: "Senior Mobile Application Developer (Flutter / React Native)",
    department: "Engineering",
    location: "Siwan, Bihar / Remote",
    type: "Full-Time",
    experience: "3+ Years",
    salary: "₹12 - ₹22 LPA",
    tags: ["Flutter", "React Native", "Dart", "TypeScript", "iOS/Android", "Firebase"],
    description:
      "Engineer smooth 60fps cross-platform iOS and Android mobile apps for FinTech, healthcare, marketplaces, and enterprise clients.",
    responsibilities: [
      "Develop offline-first mobile applications with Flutter or React Native.",
      "Integrate biometrics, WebRTC video calling, push notifications, and payment SDKs.",
      "Manage App Store and Google Play automated release lifecycles.",
    ],
    requirements: [
      "3+ years of mobile development with live apps on Play Store / App Store.",
      "Proficiency in state management (Riverpod/Bloc or Zustand/Redux).",
      "Strong eye for mobile animations, gesture responsiveness, and clean code.",
    ],
    perks: [
      "Test device budget (iOS & Android)",
      "Remote flexibility and generous leave policy",
      "Health insurance & annual performance increments",
    ],
  },
  {
    id: 6,
    title: "Technical Business Analyst & Product Owner",
    department: "Business",
    location: "Siwan, Bihar (On-site / Hybrid)",
    type: "Full-Time",
    experience: "2+ Years",
    salary: "₹8 - ₹15 LPA",
    tags: ["Product Scoping", "Agile / Scrum", "Jira", "User Stories", "Client Liaison"],
    description:
      "Bridge client business goals with agile engineering sprints, writing crisp user stories, SRS documents, and milestone schedules.",
    responsibilities: [
      "Lead discovery workshops with stakeholders to document clear functional specs.",
      "Author SRS blueprints, user stories, acceptance criteria, and milestone timelines.",
      "Coordinate weekly sprint demos alongside project leads and QA analysts.",
    ],
    requirements: [
      "2+ years as a Technical Business Analyst or Product Owner in a software agency.",
      "Clear understanding of SDLC, REST APIs, databases, and UX workflows.",
      "Strong English communication skills and experience with Jira/Figma.",
    ],
    perks: [
      "Clear progression track to Product Delivery Lead",
      "Direct collaboration with international clients",
      "Health insurance and annual performance bonus",
    ],
  },
];

const hiringSteps = [
  {
    step: "01",
    title: "Application & Portfolio Review",
    time: "24 - 48 Hours",
    desc: "Our engineering leads review your GitHub repositories, live projects, academic background, and core skills.",
  },
  {
    step: "02",
    title: "Practical Screening / Task Call",
    time: "30 - 45 Minutes",
    desc: "A friendly technical conversation on fundamentals, coding projects, and problem-solving clarity.",
  },
  {
    step: "03",
    title: "Team Lead & Culture Discussion",
    time: "20 - 30 Minutes",
    desc: "Connect with our engineering pod leads to align on mentorship, duration, salary/stipend, and deliverables.",
  },
  {
    step: "04",
    title: "Offer Letter & Fast Onboarding",
    time: "Within 24 Hours",
    desc: "Receive your official offer letter (or internship cohort welcome kit) and start contributing on real projects.",
  },
];

const culturePerks = [
  {
    icon: HiCodeBracket,
    title: "Real Production Codebases",
    desc: "Build with React 19, Next.js 16, Flutter, Python/FastAPI, and modern AWS microservices used by real customers.",
  },
  {
    icon: HiMapPin,
    title: "Hybrid & Remote Flexibility",
    desc: "Collaborate from our Siwan, Bihar Innovation Hub or remotely within structured, supportive Agile pods.",
  },
  {
    icon: HiCurrencyDollar,
    title: "Transparent Pay & Stipends",
    desc: "Competitive full-time packages alongside paid internship tracks and clear full-time PPO conversion metrics.",
  },
  {
    icon: HiAcademicCap,
    title: "Mentorship & Certifications",
    desc: "Weekly code reviews with senior architects plus sponsored cloud certifications and technical workshops.",
  },
  {
    icon: HiHeart,
    title: "Health & Supportive Culture",
    desc: "Medical benefits for full-time staff, balanced sprint expectations, and zero toxic micromanagement.",
  },
  {
    icon: HiShieldCheck,
    title: "Merit-Driven Growth",
    desc: "Flat engineering hierarchy where strong execution unlocks ownership, bonuses, and rapid role progression.",
  },
];

const internshipHighlights = [
  {
    icon: HiRocketLaunch,
    title: "Live Client Production Work",
    desc: "No repetitive dummy clones—interns contribute real features to active SaaS, web & mobile builds.",
  },
  {
    icon: HiCurrencyDollar,
    title: "Monthly Stipend + PPO",
    desc: "Earn ₹6,000 – ₹18,000/month performance stipend with direct Pre-Placement Offer (PPO) opportunities.",
  },
  {
    icon: HiUserGroup,
    title: "1-on-1 Engineer Mentorship",
    desc: "Pair programming, Git workflow discipline, code reviews, and weekly demos with senior architects.",
  },
  {
    icon: HiAcademicCap,
    title: "Certificate & LoR",
    desc: "Verified NexoraLab Internship Certificate, portfolio project credits, and Letter of Recommendation.",
  },
];

const Careers: React.FC = () => {
  const location = useLocation();
  const isInternshipRoute = location.pathname === "/internships";
  const isStandalone = location.pathname === "/careers" || isInternshipRoute;

  const [activeDepartment, setActiveDepartment] = useState<string>(
    isInternshipRoute || location.hash === "#internships" ? "Internships" : "All"
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);
  const [applyingJob, setApplyingJob] = useState<JobPosition | null>(null);
  const [positionsList, setPositionsList] = useState<JobPosition[]>(openPositions);

  useEffect(() => {
    if (isInternshipRoute || location.hash === "#internships") {
      setActiveDepartment("Internships");
      const openingsEl = document.getElementById("openings");
      if (openingsEl && location.hash === "#internships") {
        setTimeout(() => openingsEl.scrollIntoView({ behavior: "smooth" }), 120);
      }
    }
  }, [isInternshipRoute, location.hash]);

  useEffect(() => {
    const fetchCmsCareers = async () => {
      try {
        const items = await contentService.getContent("careers");
        if (items && items.length > 0) {
          const mapped: JobPosition[] = items.map((item: any, idx: number) => ({
            id: item._id || item.id || idx + 1,
            title: item.title,
            department: (item.department || "Engineering") as any,
            location: item.location || "Siwan, Bihar / Remote",
            type: item.jobType || "Full-Time",
            experience: item.experience || "3+ Years",
            salary: item.salary || "Competitive",
            tags: Array.isArray(item.tags) ? item.tags : ["Engineering"],
            description: item.description || "",
            responsibilities: Array.isArray(item.responsibilities) ? item.responsibilities : [],
            requirements: Array.isArray(item.requirements) ? item.requirements : [],
            perks: Array.isArray(item.perks) ? item.perks : [],
          }));
          // Always retain local internship campaign positions if CMS doesn't list Internships yet
          const hasCmsInternships = mapped.some((m) => m.department === "Internships");
          setPositionsList(hasCmsInternships ? mapped : [...internshipPositions, ...mapped]);
        }
      } catch {
        // Fallback to openPositions
      }
    };
    fetchCmsCareers();
  }, []);

  // Application form state
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [applicantExperience, setApplicantExperience] = useState("");
  const [applicantDuration, setApplicantDuration] = useState("3 Months (Recommended)");
  const [applicantPortfolio, setApplicantPortfolio] = useState("");
  const [applicantCover, setApplicantCover] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const departments = ["All", "Internships", "Engineering", "AI & Data", "Design", "Business"];

  const filteredJobs = positionsList.filter((job) => {
    const matchesDept =
      activeDepartment === "All" || job.department === activeDepartment;
    const matchesSearch =
      searchQuery === "" ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (Array.isArray(job.tags) && job.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const handleOpenGeneralInternship = () => {
    setApplyingJob({
      id: "cohort-2026",
      title: "NexoraLab Internship Campaign 2026 (General Track)",
      department: "Internships",
      location: "Siwan, Bihar / Remote",
      type: "Internship (2–6 Mos)",
      experience: "Student / Fresher",
      salary: "Performance Stipend + PPO",
      tags: ["Web", "Mobile", "AI", "UI/UX", "DevOps"],
      description: "General cohort application for 2026 software internships.",
      responsibilities: [],
      requirements: [],
      perks: [],
    });
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail || !applicantPhone) {
      toast.error("Please fill all required fields.", { theme: "dark" });
      return;
    }

    const isInternship = applyingJob?.department === "Internships";
    const composedMessage = isInternship
      ? `Preferred Duration: ${applicantDuration}\n${applicantCover}`
      : applicantCover;

    setIsSubmitting(true);
    try {
      await formsService.submitCareer({
        name: applicantName,
        email: applicantEmail,
        phone: applicantPhone,
        roleApplied: applyingJob?.title || "Engineering Candidate",
        experience: applicantExperience || (isInternship ? "Student / Fresher" : "Not specified"),
        portfolioUrl: applicantPortfolio,
        message: composedMessage,
        _hp: "",
      });

      toast.success(
        `Application submitted for ${applyingJob?.title}! Our team will review your profile within 48 hours.`,
        { theme: "dark", autoClose: 4500 }
      );

      const waMsg = `Hi NexoraLab ${isInternship ? "Internship Campaign" : "Careers"} Team,%0A%0AI would like to apply for *${applyingJob?.title}*:%0A%0A*Name:* ${applicantName}%0A*Email:* ${applicantEmail}%0A*Phone:* ${applicantPhone}%0A*${isInternship ? "College / Skills" : "Experience"}:* ${applicantExperience || "Fresher"}%0A${isInternship ? `*Duration:* ${applicantDuration}%0A` : ""}*Portfolio / GitHub:* ${applicantPortfolio}%0A*Note:* ${applicantCover || "N/A"}%0A%0APlease review my profile.`;

      setApplyingJob(null);
      setApplicantName("");
      setApplicantEmail("");
      setApplicantPhone("");
      setApplicantExperience("");
      setApplicantPortfolio("");
      setApplicantCover("");

      window.open(`https://wa.me/917079884369?text=${waMsg}`, "_blank");
    } catch {
      toast.error("Unable to submit application right now. Please try again.", { theme: "dark" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className={`relative overflow-hidden bg-transparent min-h-screen transition-colors duration-300 ${
        isStandalone ? "pt-32 sm:pt-36 md:pt-40 pb-24" : "py-16 md:py-24"
      }`}
    >
      {isStandalone && (
        <SEO
          title={
            isInternshipRoute
              ? "Internship Campaign 2026 | Software & AI Internships - NexoraLab"
              : "Careers & Internships at NexoraLab Technologies"
          }
          description="Apply for NexoraLab Technologies' 2026 Internship Campaign and full-time software engineering careers in Web, Mobile, AI, UI/UX, and Cloud DevOps (Remote & Siwan, Bihar)."
          keywords={[
            "software engineering internship India 2026",
            "NexoraLab internship campaign",
            "React Node Flutter internship Siwan Bihar",
            "careers at NexoraLab Technologies",
            "software developer jobs Bihar",
            "remote tech internship with stipend PPO",
          ]}
          canonical={`https://nexoralabtechnologies.in${isInternshipRoute ? "/internships" : "/careers"}`}
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0D1017] px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8] mb-4"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>
              {isInternshipRoute
                ? "Internship Campaign 2026 • Applications Open"
                : "Hiring Full-Time & 2026 Intern Cohort"}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.4 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-[-0.03em] font-['Outfit']"
          >
            {isInternshipRoute ? (
              <>
                Launch your tech career with{" "}
                <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                  live production internships
                </span>
              </>
            ) : (
              <>
                Build real software with{" "}
                <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                  NexoraLab Technologies
                </span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto"
          >
            {isInternshipRoute
              ? "Gain hands-on industry experience shipping real client web apps, mobile apps, UI systems, and AI backends alongside senior engineers—with monthly stipends and full-time PPO opportunities."
              : "Join our full-time engineering pods or apply for our 2026 Internship Campaign in Web, Mobile, Cloud DevOps, UI/UX Design, and AI Systems."}
          </motion.p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D1017] border border-white/[0.08] px-3.5 py-1.5">
              <HiMapPin className="text-[#38BDF8]" /> Siwan, Bihar Hub &amp; Remote
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D1017] border border-white/[0.08] px-3.5 py-1.5">
              <HiAcademicCap className="text-[#38BDF8]" /> 2026 Paid Internship Cohort
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D1017] border border-white/[0.08] px-3.5 py-1.5">
              <HiClock className="text-[#38BDF8]" /> 48-Hr Review SLA
            </span>
          </div>
        </div>

        {/* Dedicated Internship Campaign 2026 Banner Showcase */}
        <div
          id="internships"
          className="mt-14 rounded-2xl border border-[#38BDF8]/30 bg-[#0D1017] p-6 sm:p-10 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.25),inset_0_1px_0_rgba(255,255,255,0.06)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/[0.08]">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
                <span>Active Recruitment Campaign • Cohort 2026</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-[-0.02em] font-['Outfit']">
                NexoraLab Internship Campaign 2026
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Open for B.Tech, BCA, MCA, B.Sc CS students and ambitious self-taught developers. Work directly on agency client repositories, master production Git workflows, earn a performance stipend, and qualify for a full-time developer role.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
              <button
                onClick={handleOpenGeneralInternship}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-6 py-3.5 text-xs sm:text-sm font-bold hover:bg-slate-200 transition cursor-pointer"
              >
                <span>Apply for Internship Now</span>
                <HiArrowRight />
              </button>
              <button
                onClick={() => {
                  setActiveDepartment("Internships");
                  document.getElementById("openings")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-6 py-3 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/[0.08] transition cursor-pointer"
              >
                <span>Browse 6 Internship Tracks</span>
              </button>
            </div>
          </div>

          {/* 4 Campaign Benefits */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {internshipHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.08] bg-[#07080D] p-5 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#38BDF8] mb-3.5">
                      <Icon className="text-base" />
                    </div>
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Open Positions & Internship Directory */}
        <div id="openings" className="mt-20 pt-14 border-t border-white/[0.06]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8] mb-2">
                <span>Openings &amp; Internship Tracks</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-['Outfit'] tracking-[-0.02em]">
                {activeDepartment === "Internships" ? "2026 Internship Tracks" : "Explore Available Roles"}{" "}
                <span className="text-sm font-semibold text-[#38BDF8] font-mono">
                  ({filteredJobs.length})
                </span>
              </h2>
            </div>

            {/* Live Search */}
            <div className="w-full md:w-80">
              <div className="relative">
                <HiMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-base pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search intern track, role or skill..."
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0D1017] pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]/60 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Department Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-white/[0.06]">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setActiveDepartment(dept)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  activeDepartment === dept
                    ? "bg-white text-[#07080D]"
                    : dept === "Internships"
                    ? "border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] hover:bg-[#38BDF8]/20"
                    : "border border-white/[0.08] bg-[#0D1017] text-slate-400 hover:border-white/[0.18] hover:text-white"
                }`}
              >
                {dept === "Internships" ? "Internships (Campaign 2026)" : dept}
              </button>
            ))}
          </div>

          {/* Jobs & Internships Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {filteredJobs.length === 0 ? (
              <div className="col-span-full text-center py-16 rounded-2xl border border-white/[0.08] bg-[#0D1017]">
                <HiBriefcase className="text-3xl text-slate-500 mx-auto mb-3" />
                <p className="text-base text-white font-semibold">No open roles or internships matched your query.</p>
                <p className="text-xs text-slate-400 mt-1">Send your resume directly to nexoralabtechnologies@gmail.com</p>
              </div>
            ) : (
              filteredJobs.map((job) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0D1017] p-6 sm:p-7 transition-all duration-200 hover:border-white/[0.18] hover:bg-[#121622] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <div>
                    {/* Role Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className={`inline-block rounded-md border px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider mb-2 ${
                            job.department === "Internships"
                              ? "border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]"
                              : "bg-white/[0.04] border-white/[0.08] text-[#38BDF8]"
                          }`}
                        >
                          {job.department === "Internships" ? "Internship Track" : job.department}
                        </span>
                        <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-[#38BDF8] transition-colors font-['Outfit']">
                          {job.title}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-md bg-emerald-500/[0.08] border border-emerald-500/20 px-2.5 py-1 text-[11px] font-mono text-emerald-400">
                        {job.type}
                      </span>
                    </div>

                    {/* Metadata Pills */}
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
                      <span className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1">
                        <HiMapPin className="text-[#38BDF8]" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1">
                        <HiClock className="text-[#38BDF8]" />
                        {job.experience}
                      </span>
                      <span className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1 text-[#38BDF8] font-medium">
                        <HiCurrencyDollar className="text-sm" />
                        {job.salary}
                      </span>
                    </div>

                    <p className="mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2 font-normal">
                      {job.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="rounded-md bg-white/[0.03] border border-white/[0.07] px-2.5 py-0.5 text-[11px] font-mono text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      onClick={() => setSelectedJob(job)}
                      className="w-full sm:w-auto text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition cursor-pointer py-2"
                    >
                      View Track Syllabus &amp; Perks →
                    </button>

                    <button
                      onClick={() => setApplyingJob(job)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-5 py-2.5 text-xs sm:text-sm font-bold transition hover:bg-slate-200 cursor-pointer"
                    >
                      <span>{job.department === "Internships" ? "Apply for Internship" : "Apply Now"}</span>
                      <HiArrowRight />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Culture & Perks Grid */}
        <div className="mt-20 pt-16 border-t border-white/[0.06]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8] mb-2">
              Why Join Us
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] tracking-[-0.02em]">
              Engineered for high autonomy, mentorship &amp; growth
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {culturePerks.map((perk, idx) => {
              const PerkIcon = perk.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06, duration: 0.35 }}
                  className="flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0D1017] p-6 transition hover:border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#38BDF8] mb-4">
                      <PerkIcon className="text-lg" />
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2 font-['Outfit']">{perk.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                      {perk.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Hiring Process */}
        <div className="mt-20 pt-16 border-t border-white/[0.06]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8] mb-2">
              Selection Process
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit']">
              Fast, transparent hiring &amp; intern selection
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 font-normal">
              From application review to offer letter or internship cohort onboarding in under 4 days.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {hiringSteps.map((step, idx) => (
              <div
                key={idx}
                className="relative flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0D1017] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#38BDF8] font-mono font-semibold text-xs">
                      {step.step}
                    </span>
                    <span className="text-[10px] font-mono text-slate-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 rounded-md">
                      {step.time}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 font-['Outfit']">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* General Application Banner */}
        <div className="mt-20 rounded-2xl border border-white/[0.1] bg-[#0D1017] p-8 sm:p-12 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <div className="max-w-2xl mx-auto">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#38BDF8] mb-4">
              <HiSparkles className="text-2xl" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit']">
              Interested in Campus Drives or Custom Cohort Applications?
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-slate-400 font-normal leading-relaxed">
              Students, placement cells, and experienced developers can reach out directly with their GitHub, resume, or portfolio to join our next engineering batch.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                onClick={handleOpenGeneralInternship}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-6 py-3.5 text-xs sm:text-sm font-bold transition hover:bg-slate-200 cursor-pointer"
              >
                <HiAcademicCap className="text-base" />
                <span>Submit General Internship / CV</span>
              </button>

              <a
                href="mailto:nexoralabtechnologies@gmail.com?subject=Internship%20Campaign%202026%20Application"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                <HiEnvelope className="text-base text-[#38BDF8]" />
                <span>Email Resume</span>
              </a>

              <a
                href="https://wa.me/917079884369?text=Hi%20NexoraLab%20Team%2C%20I%20would%20like%20to%20apply%20for%20the%20Internship%20Campaign%202026."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] px-6 py-3.5 text-xs sm:text-sm font-semibold text-emerald-400 transition hover:bg-emerald-500/[0.15]"
              >
                <FaWhatsapp className="text-base" />
                <span>WhatsApp Recruitment</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* JOB / INTERNSHIP DETAILS MODAL */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0D1017] p-6 sm:p-8 shadow-2xl text-left custom-scrollbar"
            >
              <button
                onClick={() => setSelectedJob(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white transition cursor-pointer"
              >
                <HiXMark className="text-lg" />
              </button>

              <div className="pr-12">
                <span className="inline-block rounded-md bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-[10px] font-mono text-[#38BDF8] uppercase tracking-wider mb-2">
                  {selectedJob.department} • {selectedJob.type}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                  {selectedJob.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1">
                    <HiMapPin className="text-[#38BDF8]" /> {selectedJob.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1">
                    <HiClock className="text-[#38BDF8]" /> {selectedJob.experience}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1 text-[#38BDF8] font-medium">
                    <HiCurrencyDollar /> {selectedJob.salary}
                  </span>
                </div>
              </div>

              <div className="mt-7 space-y-6 text-xs sm:text-sm text-slate-300 font-normal">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Overview
                  </h3>
                  <p className="leading-relaxed">{selectedJob.description}</p>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    {selectedJob.department === "Internships" ? "What You Will Build & Learn" : "Key Responsibilities"}
                  </h3>
                  <div className="space-y-2">
                    {selectedJob.responsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <HiCheckCircle className="text-[#38BDF8] text-base shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Eligibility &amp; Requirements
                  </h3>
                  <div className="space-y-2">
                    {selectedJob.requirements.map((req, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <HiCheckCircle className="text-[#38BDF8] text-base shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Perks &amp; Benefits
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedJob.perks.map((p, i) => (
                      <div key={i} className="flex items-start gap-2 rounded-xl bg-white/[0.02] border border-white/[0.06] p-3">
                        <HiSparkles className="text-[#38BDF8] text-base shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => {
                    const jobToApply = selectedJob;
                    setSelectedJob(null);
                    setApplyingJob(jobToApply);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-6 py-3 text-xs sm:text-sm font-bold transition hover:bg-slate-200 cursor-pointer"
                >
                  <span>
                    {selectedJob.department === "Internships"
                      ? "Apply For This Internship Track"
                      : "Apply For This Position"}
                  </span>
                  <HiArrowRight />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* QUICK APPLY FORM MODAL */}
      <AnimatePresence>
        {applyingJob && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0D1017] p-6 sm:p-8 shadow-2xl text-left custom-scrollbar"
            >
              <button
                onClick={() => setApplyingJob(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white transition cursor-pointer"
              >
                <HiXMark className="text-lg" />
              </button>

              <div>
                <span className="text-[11px] font-mono text-[#38BDF8] uppercase tracking-wider">
                  {applyingJob.department === "Internships" ? "Internship Campaign 2026" : "Quick Application"}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] mt-1 pr-10">
                  Apply for {applyingJob.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Submit your details below for engineering review within 48 hours.
                </p>
              </div>

              <form onSubmit={handleApplySubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g. Arjun Sharma"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="arjun@domain.com"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      {applyingJob.department === "Internships"
                        ? "College / Degree & Core Skills *"
                        : "Years of Experience"}
                    </label>
                    <input
                      type="text"
                      required={applyingJob.department === "Internships"}
                      value={applicantExperience}
                      onChange={(e) => setApplicantExperience(e.target.value)}
                      placeholder={
                        applyingJob.department === "Internships"
                          ? "e.g. B.Tech CSE 6th Sem • React, Node"
                          : "e.g. 4.5 Years"
                      }
                      className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                    />
                  </div>
                </div>

                {applyingJob.department === "Internships" && (
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Preferred Internship Duration
                    </label>
                    <select
                      value={applicantDuration}
                      onChange={(e) => setApplicantDuration(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                    >
                      <option value="2 Months (Summer / Short-Term)">2 Months (Summer / Short-Term)</option>
                      <option value="3 Months (Recommended)">3 Months (Recommended)</option>
                      <option value="6 Months (Industrial + PPO Track)">6 Months (Industrial + PPO Track)</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Portfolio / GitHub / Resume Link *
                  </label>
                  <input
                    type="url"
                    required
                    value={applicantPortfolio}
                    onChange={(e) => setApplicantPortfolio(e.target.value)}
                    placeholder="https://github.com/yourhandle or Drive resume link"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Projects Built or Statement of Purpose (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={applicantCover}
                    onChange={(e) => setApplicantCover(e.target.value)}
                    placeholder="Share 1–2 projects you have built or why you want to join this internship/role..."
                    className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-2.5 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none resize-none font-normal"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] py-3.5 text-xs sm:text-sm font-bold transition hover:bg-slate-200 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#07080D] border-t-transparent" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <HiBriefcase className="text-base" />
                        <span>Submit Application &amp; Connect on WhatsApp</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Careers;
