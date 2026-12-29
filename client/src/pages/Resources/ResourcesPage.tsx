import React from "react";
import { Link } from "react-router-dom";
import {
  HiSparkles,
  HiDocumentText,
  HiCalculator,
  HiShieldCheck,
  HiArrowUpRight,
  HiCloud,
  HiAcademicCap,
} from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";
import { useModal } from "@/context/ModalContext";

const aiTools = [
  { title: "AI Resume Analyzer", desc: "Instant audit, strengths, gaps & bullet rewrites.", path: "/resume-analyzer" },
  { title: "ATS Score Checker", desc: "Compare your resume directly against any JD.", path: "/ats-score" },
  { title: "AI Resume Builder", desc: "Craft modern ATS-friendly resumes fast.", path: "/resume-builder" },
  { title: "Portfolio Builder", desc: "Generate a clean developer portfolio layout.", path: "/portfolio-builder" },
  { title: "Skill Gap Roadmap", desc: "90-day upskilling plan for your target role.", path: "/skill-gap" },
  { title: "AI Career Coach", desc: "Salary scripts, roadmap & interview mentoring.", path: "/career-coach" },
  { title: "Salary Predictor", desc: "Market compensation benchmarks by stack & city.", path: "/salary-prediction" },
  { title: "AI Mock Interview", desc: "Practice technical Q&A with structured scoring.", path: "/interview" },
];

const guides = [
  {
    icon: HiDocumentText,
    title: "Engineering Insights & Blog",
    desc: "Notes on React 19 performance, applied AI guardrails, and pragmatic cloud infrastructure.",
    path: "/insights",
    tag: "Articles",
  },
  {
    icon: HiCalculator,
    title: "Interactive Project Estimator",
    desc: "Estimate timeline and budget range for web apps, redesigns, mobile builds, and AI features.",
    path: "/quote",
    tag: "Calculator",
  },
  {
    icon: HiCloud,
    title: "Cloud & Deployment Checklists",
    desc: "Practical pre-launch standards for SSL, backups, rate limiting, CORS, and monitoring.",
    path: "/services#cloud",
    tag: "Blueprint",
  },
  {
    icon: HiShieldCheck,
    title: "Security & Privacy Standards",
    desc: "How we protect client IP, API endpoints, databases, and personal data.",
    path: "/privacy-policy",
    tag: "Compliance",
  },
  {
    icon: HiAcademicCap,
    title: "Internship & Learning Tracks",
    desc: "Hands-on engineering programs for ambitious developers ready to ship real code.",
    path: "/internships",
    tag: "Programs",
  },
  {
    icon: HiSparkles,
    title: "NexoraLab Agency Deck",
    desc: "Capabilities overview, delivery model, case studies, and engagement pricing.",
    action: "brochure",
    tag: "PDF Deck",
  },
];

const ResourcesPage: React.FC = () => {
  const { openBrochureModal } = useModal();

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Resources & Free AI Tools — NexoraLab Technologies"
        description="Explore NexoraLab's free AI career tools, project estimator, engineering insights, and launch blueprints."
      />

      <section className="pb-14 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5 lg:ml-auto lg:mr-auto lg:max-w-[1320px]">
          <div className="max-w-3xl space-y-5">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
              Resources Hub
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.08] sm:leading-[1.05] font-['Space_Grotesk']">
              Free tools, guides &amp;{" "}
              <span className="nx-shimmer-text">engineering blueprints.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
              Practical resources built by our team — including our complete
              8-tool AI career suite and transparent scoping guides.
            </p>
          </div>
        </div>
      </section>

      {/* AI Career Suite Grid */}
      <section id="interactive-ai-tools" className="bg-[#F6F8FC] py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
                01 / AI Career Suite
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                8 Free AI-Powered Tools
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiTools.map((tool, i) => (
              <Reveal key={tool.path} delay={i * 0.04} y={14}>
                <SpotlightCard className="nx-card h-full">
                  <Link
                    to={tool.path}
                    className="group flex h-full flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="rounded-md bg-[#5B2EFF]/10 px-2 py-0.5 text-[10px] font-mono font-semibold text-[#5B2EFF]">
                          FREE AI
                        </span>
                        <HiArrowUpRight className="text-sm text-[#94A3B8] group-hover:text-[#0052FF] transition-colors" />
                      </div>
                      <h3 className="text-base font-bold text-[#0A0F1F] group-hover:text-[#0052FF] transition-colors font-['Space_Grotesk']">
                        {tool.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                  </Link>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Guides & Downloads */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
              02 / Guides &amp; Downloads
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Reference material for founders &amp; teams
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {guides.map((g, i) => {
              const Icon = g.icon;
              const inner = (
                <div className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] text-[#0052FF]">
                        <Icon className="text-lg" />
                      </span>
                      <span className="text-[10.5px] font-mono uppercase text-[#64748B]">
                        {g.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      {g.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {g.desc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#0052FF]">
                    <span>{g.action === "brochure" ? "Download PDF" : "Open"}</span>
                    <HiArrowUpRight className="text-xs" />
                  </span>
                </div>
              );

              return (
                <Reveal key={g.title} delay={i * 0.04} y={14}>
                  <SpotlightCard className="nx-card h-full">
                    {g.action === "brochure" ? (
                      <button
                        onClick={openBrochureModal}
                        className="w-full h-full text-left cursor-pointer"
                      >
                        {inner}
                      </button>
                    ) : (
                      <Link to={g.path || "/"} className="block h-full">
                        {inner}
                      </Link>
                    )}
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;
