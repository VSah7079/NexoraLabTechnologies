import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import SEO from "@/components/common/SEO";
import {
  HiMapPin,
  HiClock,
  HiArrowRight,
  HiRocketLaunch,
  HiCheckCircle,
  HiMagnifyingGlass,
  HiCurrencyDollar,
  HiAcademicCap,
  HiUserGroup,
  HiChevronDown,
  HiInformationCircle,
} from "react-icons/hi2";

export interface InternshipTrack {
  id: number | string;
  title: string;
  location: string;
  duration: string;
  eligibility: string;
  stipend: string;
  tags: string[];
  description: string;
  learnings: string[];
  requirements: string[];
  perks: string[];
}

export const internshipTracks: InternshipTrack[] = [
  {
    id: 101,
    title: "Full-Stack Web Development Intern (React & Node.js)",
    location: "Siwan, Bihar / Remote",
    duration: "3–6 Months",
    eligibility: "Fresher / Final Year",
    stipend: "₹10,000 - ₹18,000/mo Stipend + PPO",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Git"],
    description:
      "Work directly inside an agile engineering pod shipping live client web portals, SaaS dashboards, and REST APIs under senior code review.",
    learnings: [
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
      "Performance Stipend + Full-Time PPO Path",
      "Real Production Client Project Experience",
      "Verified Internship Certificate & Letter of Recommendation",
      "Weekly 1-on-1 Code Reviews with Principal Engineers",
    ],
  },
  {
    id: 102,
    title: "Mobile App Development Intern (Flutter / React Native)",
    location: "Siwan, Bihar / Remote",
    duration: "3–6 Months",
    eligibility: "Fresher / Final Year",
    stipend: "₹10,000 - ₹16,000/mo Stipend + PPO",
    tags: ["Flutter", "Dart", "React Native", "Firebase", "REST APIs", "Mobile UI"],
    description:
      "Join our mobile studio to build smooth cross-platform iOS and Android interfaces, offline state flows, and push notification integrations.",
    learnings: [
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
      "Monthly Stipend + PPO Conversion Path",
      "Exposure to Live Play Store & App Store Releases",
      "Official Experience Certificate & Mentorship",
      "Flexible Remote / Hybrid Siwan Hub Options",
    ],
  },
  {
    id: 103,
    title: "AI & Python Backend Engineering Intern",
    location: "Siwan, Bihar / Remote",
    duration: "3–6 Months",
    eligibility: "Fresher / Final Year",
    stipend: "₹10,000 - ₹18,000/mo Stipend + PPO",
    tags: ["Python", "FastAPI", "PostgreSQL", "LLM APIs", "Vector Search", "Docker"],
    description:
      "Assist our backend & AI team in building scalable Python microservices, automated workflow integrations, and document processing pipelines.",
    learnings: [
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
      "Mentorship from Senior Backend Engineers",
    ],
  },
  {
    id: 104,
    title: "UI/UX Product Design Intern (Figma & Design Systems)",
    location: "Siwan, Bihar / Remote",
    duration: "3–6 Months",
    eligibility: "Fresher / Final Year",
    stipend: "₹8,000 - ₹14,000/mo Stipend + PPO",
    tags: ["Figma", "Wireframing", "Prototyping", "Design Systems", "UI/UX"],
    description:
      "Design modern web portals, SaaS dashboards, and mobile user journeys alongside senior product designers and frontend developers.",
    learnings: [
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
      "Monthly Stipend + PPO Opportunity",
      "Official Completion Certificate & LoR",
      "Direct Design Critique Sessions with Senior Leads",
    ],
  },
  {
    id: 105,
    title: "Cloud, DevOps & QA Automation Intern",
    location: "Siwan, Bihar / Remote",
    duration: "3–6 Months",
    eligibility: "Fresher / Final Year",
    stipend: "₹8,000 - ₹15,000/mo Stipend + PPO",
    tags: ["Linux", "Docker", "AWS Basics", "GitHub Actions", "Playwright QA"],
    description:
      "Learn real-world deployment automation, automated regression testing, API testing, and cloud uptime monitoring across agency projects.",
    learnings: [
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
      "Monthly Stipend + PPO Path",
      "Verified Internship Certificate & LoR",
      "Mentorship from Cloud Architects",
    ],
  },
  {
    id: 106,
    title: "Digital Marketing, SEO & Agency Growth Intern",
    location: "Siwan, Bihar / Hybrid",
    duration: "2–4 Months",
    eligibility: "Fresher / Graduate",
    stipend: "₹6,000 - ₹12,000/mo Stipend + PPO",
    tags: ["Technical SEO", "Content Strategy", "LinkedIn Growth", "Analytics"],
    description:
      "Support NexoraLab's marketing and agency outreach through SEO audits, B2B case study content, LinkedIn campaigns, and conversion tracking.",
    learnings: [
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

const selectionSteps = [
  {
    step: "01",
    title: "Submit Internship Form",
    time: "24 - 48 Hours",
    desc: "Share your college details, preferred track, and GitHub/portfolio or demo project links.",
  },
  {
    step: "02",
    title: "Fundamentals Screening",
    time: "25 Minutes",
    desc: "A friendly technical conversation around your academic projects and core fundamentals.",
  },
  {
    step: "03",
    title: "Track Mentor Alignment",
    time: "15 Minutes",
    desc: "Finalize your cohort duration (2, 3, or 6 months), remote/hybrid schedule, and stipend terms.",
  },
  {
    step: "04",
    title: "Offer Letter & Kickoff",
    time: "Within 24 Hours",
    desc: "Receive your official Internship Offer Letter and join active sprint onboarding.",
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
    desc: "Earn ₹6,000 – ₹18,000/month performance stipend based on role & execution with Pre-Placement Offer path.",
  },
  {
    icon: HiUserGroup,
    title: "1-on-1 Engineer Mentorship",
    desc: "Pair programming, Git workflow discipline, code reviews, and weekly demos with senior developers.",
  },
  {
    icon: HiAcademicCap,
    title: "Verified Certificate & LoR",
    desc: "Official NexoraLab Internship Certificate, real project credits, and Letter of Recommendation.",
  },
];

const Careers: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isStandalone =
    location.pathname === "/careers" || location.pathname === "/internships";

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string | number | null>(null);

  const filteredTracks = internshipTracks.filter((track) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      track.title.toLowerCase().includes(q) ||
      track.tags.some((t) => t.toLowerCase().includes(q)) ||
      track.location.toLowerCase().includes(q)
    );
  });

  const handleOpenApplyPage = (trackTitle: string) => {
    navigate(`/internships/apply?track=${encodeURIComponent(trackTitle)}`, {
      state: { track: trackTitle },
    });
  };

  return (
    <section
      className={`relative overflow-hidden bg-transparent min-h-screen transition-colors duration-300 ${
        isStandalone ? "pt-32 sm:pt-36 md:pt-40 pb-24" : "py-16 md:py-24"
      }`}
    >
      {isStandalone && (
        <SEO
          title="Internship Campaign 2026 | Software & AI Internships - NexoraLab Technologies"
          description="Apply for NexoraLab Technologies' 2026 Internship Campaign in Web Development, Mobile Apps, AI & Python, UI/UX Design, and Cloud DevOps (Remote & Siwan, Bihar)."
          keywords={[
            "software engineering internship India 2026",
            "NexoraLab internship campaign",
            "React Node Flutter internship Siwan Bihar",
            "remote tech internship with stipend",
          ]}
          canonical={`https://nexoralabtechnologies.in${location.pathname}`}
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
            <span>Internship Campaign 2026 • Applications Open</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.4 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-[-0.03em] font-['Outfit']"
          >
            Launch your tech career with{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
              live software internships
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto"
          >
            Gain hands-on industry experience shipping real client web apps, mobile apps, UI systems, and backend services alongside NexoraLab engineers—with performance stipends and certificates.
          </motion.p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D1017] border border-white/[0.08] px-3.5 py-1.5">
              <HiMapPin className="text-[#38BDF8]" /> Siwan, Bihar Hub &amp; Remote
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D1017] border border-white/[0.08] px-3.5 py-1.5">
              <HiAcademicCap className="text-[#38BDF8]" /> 6 Internship Tracks Open
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D1017] border border-white/[0.08] px-3.5 py-1.5">
              <HiClock className="text-[#38BDF8]" /> 2–6 Months Cohort
            </span>
          </div>
        </div>

        {/* Clear Hiring Status Notice */}
        <div className="mt-10 rounded-xl border border-white/[0.08] bg-[#0D1017] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-300">
          <div className="flex items-center gap-2.5">
            <HiInformationCircle className="text-[#38BDF8] text-base shrink-0" />
            <span>
              <strong className="text-white">Hiring Status Notice:</strong> No full-time lateral job openings are currently active. Applications are open exclusively for our <strong className="text-[#38BDF8]">2026 Internship Campaign</strong>.
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleOpenApplyPage("NexoraLab Internship Campaign 2026 (General Track)")}
            className="text-left sm:text-right font-semibold text-[#38BDF8] hover:underline shrink-0 cursor-pointer"
          >
            Apply for Internship →
          </button>
        </div>

        {/* Dedicated Internship Campaign 2026 Banner */}
        <div
          id="internships"
          className="mt-8 rounded-2xl border border-[#38BDF8]/30 bg-[#0D1017] p-6 sm:p-10 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.22),inset_0_1px_0_rgba(255,255,255,0.06)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/[0.08]">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
                <span>Active Campaign • Cohort 2026</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-[-0.02em] font-['Outfit']">
                NexoraLab Internship Campaign 2026
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Open for B.Tech, BCA, MCA, B.Sc CS students and self-taught developers. Work directly on agency client repositories, master production Git workflows, earn a performance stipend, and receive a verified completion certificate.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
              <button
                type="button"
                onClick={() => handleOpenApplyPage("NexoraLab Internship Campaign 2026 (General Track)")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-6 py-3.5 text-xs sm:text-sm font-bold hover:bg-slate-200 transition cursor-pointer"
              >
                <span>Apply for Internship Now</span>
                <HiArrowRight />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById("openings")?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-6 py-3 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/[0.08] transition cursor-pointer"
              >
                <span>Explore 6 Tracks Below</span>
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

        {/* 6 Internship Tracks Directory */}
        <div id="openings" className="mt-20 pt-14 border-t border-white/[0.06]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8] mb-2">
                <span>Cohort 2026 Programs</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-['Outfit'] tracking-[-0.02em]">
                2026 Internship Tracks{" "}
                <span className="text-sm font-semibold text-[#38BDF8] font-mono">
                  ({filteredTracks.length})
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
                  placeholder="Search intern track or skill..."
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0D1017] pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]/60 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Tracks Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {filteredTracks.length === 0 ? (
              <div className="col-span-full text-center py-16 rounded-2xl border border-white/[0.08] bg-[#0D1017]">
                <HiAcademicCap className="text-3xl text-slate-500 mx-auto mb-3" />
                <p className="text-base text-white font-semibold">No internship tracks matched your query.</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-3 text-xs font-semibold text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Show All 6 Internship Tracks
                </button>
              </div>
            ) : (
              filteredTracks.map((track) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0D1017] p-6 sm:p-7 transition-all duration-200 hover:border-white/[0.18] hover:bg-[#121622] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="inline-block rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 text-[10px] font-mono text-[#38BDF8] uppercase tracking-wider mb-2">
                          Internship Track
                        </span>
                        <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-[#38BDF8] transition-colors font-['Outfit']">
                          {track.title}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-md bg-emerald-500/[0.08] border border-emerald-500/20 px-2.5 py-1 text-[11px] font-mono text-emerald-400">
                        {track.duration}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
                      <span className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1">
                        <HiMapPin className="text-[#38BDF8]" />
                        {track.location}
                      </span>
                      <span className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1">
                        <HiClock className="text-[#38BDF8]" />
                        {track.eligibility}
                      </span>
                      <span className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1 text-[#38BDF8] font-medium">
                        <HiCurrencyDollar className="text-sm" />
                        {track.stipend}
                      </span>
                    </div>

                    <p className="mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                      {track.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {track.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="rounded-md bg-white/[0.03] border border-white/[0.07] px-2.5 py-0.5 text-[11px] font-mono text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(expandedId === track.id ? null : track.id)
                        }
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition cursor-pointer py-2"
                      >
                        <span>
                          {expandedId === track.id
                            ? "Hide Track Syllabus"
                            : "View Track Syllabus & Perks"}
                        </span>
                        <HiChevronDown
                          className={`text-sm transition-transform ${
                            expandedId === track.id ? "rotate-180 text-[#38BDF8]" : ""
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenApplyPage(track.title)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-5 py-2.5 text-xs sm:text-sm font-bold transition hover:bg-slate-200 cursor-pointer"
                      >
                        <span>Apply for Internship</span>
                        <HiArrowRight />
                      </button>
                    </div>

                    {expandedId === track.id && (
                      <div className="mt-5 pt-5 border-t border-white/[0.08] space-y-4 text-xs text-slate-300">
                        <div>
                          <h4 className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8] mb-2">
                            What You Will Build &amp; Learn
                          </h4>
                          <ul className="space-y-1.5">
                            {track.learnings.map((r, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-2">
                                <HiCheckCircle className="text-[#38BDF8] text-sm shrink-0 mt-0.5" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2">
                            Eligibility &amp; Perks
                          </h4>
                          <ul className="space-y-1.5">
                            {track.requirements.map((req, qIdx) => (
                              <li key={qIdx} className="flex items-start gap-2 text-slate-400">
                                <span className="text-[#38BDF8] font-bold">•</span>
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {track.perks.map((p, pIdx) => (
                              <span
                                key={pIdx}
                                className="rounded-md border border-white/[0.08] bg-[#07080D] px-2.5 py-1 text-[11px] text-slate-200"
                              >
                                {p}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* 4-Step Internship Selection Process */}
        <div className="mt-20 pt-16 border-t border-white/[0.06]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8] mb-2">
              Selection Process
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit']">
              Simple 4-step intern onboarding
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 font-normal">
              Fast, transparent screening completed within 4 days from application.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {selectionSteps.map((step, idx) => (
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
      </div>
    </section>
  );
};

export default Careers;
