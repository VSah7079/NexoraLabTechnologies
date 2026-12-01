import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiMagnifyingGlass,
  HiPaintBrush,
  HiCommandLine,
  HiRocketLaunch,
  HiArrowTrendingUp,
  HiCheckCircle,
  HiArrowRight,
  HiArrowLeft,
  HiSparkles,
  HiClock,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const steps = [
  {
    step: "01",
    id: "discovery",
    title: "Discovery, SRS & Architecture",
    shortDesc: "Align on business goals, system requirements, technical feasibility, and sprint estimates.",
    icon: HiMagnifyingGlass,
    duration: "Week 1",
    tagline: "Laying the Product & Technical Foundation",
    description:
      "Every successful software build begins with deep discovery. Our solutions architects map your functional requirements, user personas, scalability targets, and third-party integrations into a concrete Software Requirements Specification (SRS) and fixed milestone plan.",
    deliverables: [
      "Software Requirements Specification (SRS) & User Flows",
      "System Architecture Blueprint & Stack Selection",
      "Fixed-Scope Milestone Roadmap & Budget Estimate",
      "Bilateral NDA & Full IP Transfer Agreement",
    ],
    techStack: ["Miro", "Jira", "Notion", "Postman", "Swagger", "Draw.io"],
  },
  {
    step: "02",
    id: "design",
    title: "Architecture & UI/UX Design",
    shortDesc: "Design pixel-perfect Figma user flows, design systems, and database schemas.",
    icon: HiPaintBrush,
    duration: "Weeks 2 - 3",
    tagline: "Crafting Intuitive, High-Converting Interfaces",
    description:
      "Our product designers craft modern, accessible, and responsive user experiences. We translate complex product workflows into clean, interactive Figma prototypes accompanied by complete design tokens, typography scales, and modular component libraries.",
    deliverables: [
      "Interactive High-Fidelity Figma Prototypes",
      "Comprehensive Design System (Tokens, Typography, Colors)",
      "Relational & Vector Database Schema Specifications",
      "REST & GraphQL API Contract Documentation",
    ],
    techStack: ["Figma", "Adobe CC", "TailwindCSS Design Tokens", "Lucidchart", "Swagger"],
  },
  {
    step: "03",
    id: "engineering",
    title: "Agile Engineering Sprints",
    shortDesc: "Develop the full-stack codebase in 2-week agile sprints with automated unit tests.",
    icon: HiCommandLine,
    duration: "Weeks 4 - 8",
    tagline: "Clean, Maintainable, Production-Grade Code",
    description:
      "Our dedicated senior engineering pods write clean, modular, and type-safe code in two-week agile sprints. You receive weekly live staging deployments, transparent Git commit logs, and regular sprint reviews to provide real-time feedback.",
    deliverables: [
      "Modular Full-Stack Codebase (React 19, Next.js, Node.js, Python)",
      "Automated Unit & Integration Test Suites (>85% Coverage)",
      "Bi-Weekly Staging Builds for Stakeholder Review",
      "Real-Time Slack/Jira Collaboration with Lead Developers",
    ],
    techStack: ["React 19", "Next.js 16", "TypeScript", "Python / FastAPI", "PostgreSQL", "Redis"],
  },
  {
    step: "04",
    id: "deployment",
    title: "Cloud Deployment & QA",
    shortDesc: "Perform end-to-end QA, load testing, security audits, and zero-downtime deployment.",
    icon: HiRocketLaunch,
    duration: "Weeks 9 - 10",
    tagline: "Hardened Security & Zero-Downtime Releases",
    description:
      "Prior to production release, our QA and DevOps engineers execute rigorous load testing, vulnerability scanning, and multi-device cross-browser validation. We deploy to multi-region cloud clusters with automated blue/green CI/CD pipelines.",
    deliverables: [
      "Automated End-to-End Cypress / Playwright QA Tests",
      "OWASP Security & Penetration Vulnerability Audit",
      "Zero-Downtime AWS/Azure Blue-Green Deployment Pipeline",
      "Complete Source Code, Git Repository & Cloud Ownership Transfer",
    ],
    techStack: ["AWS EKS", "Docker", "Kubernetes", "GitHub Actions", "Terraform", "Playwright"],
  },
  {
    step: "05",
    id: "scaling",
    title: "Continuous Scaling & SLA",
    shortDesc: "24/7 cloud telemetry, performance tuning, bug resolution, and continuous feature evolution.",
    icon: HiArrowTrendingUp,
    duration: "Ongoing SLA",
    tagline: "Guaranteed Uptime & Continuous Evolution",
    description:
      "Our partnership continues post-launch with 24/7 proactive cloud telemetry, database index optimization, real-time error alerts, and iterative feature development backed by an enterprise uptime service level agreement.",
    deliverables: [
      "24/7 Cloud Telemetry & Distributed Tracing (Prometheus/Grafana)",
      "Under-15-Minute Critical Incident Response Guarantee",
      "Continuous Database Query Tuning & Cache Invalidation",
      "Quarterly Security Patching & Feature Upgrades",
    ],
    techStack: ["Prometheus", "Grafana", "Datadog", "Sentry", "AWS CloudWatch", "PgBouncer"],
  },
];

const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const { openQuoteModal } = useModal();

  const current = steps[activeStep];
  const Icon = current.icon;

  const nextStep = () => {
    setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0));
  };

  const prevStep = () => {
    setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1));
  };

  return (
    <section id="how-we-work" className="relative overflow-hidden bg-transparent py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
              <span>Software Development Lifecycle</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
              How we build &amp;{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                ship your product
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
              A milestone-driven SDLC workflow spanning discovery, UI/UX prototyping, 2-week agile sprints, automated QA, and 24/7 post-launch support.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={prevStep}
              aria-label="Previous step"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-[#0D1017] text-slate-300 transition hover:border-white/[0.2] hover:text-white cursor-pointer"
            >
              <HiArrowLeft className="text-base" />
            </button>
            <button
              onClick={nextStep}
              aria-label="Next step"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-[#0D1017] text-slate-300 transition hover:border-white/[0.2] hover:text-white cursor-pointer"
            >
              <HiArrowRight className="text-base" />
            </button>
          </div>
        </div>

        {/* Step Progression Tabs Rail */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 items-stretch">
          {steps.map((item, index) => {
            const StepIcon = item.icon;
            const isActive = activeStep === index;
            return (
              <button
                key={item.id}
                onClick={() => setActiveStep(index)}
                className={`group relative flex flex-col justify-between h-full min-h-[136px] rounded-2xl border p-4 sm:p-5 text-left transition-all duration-200 cursor-pointer overflow-hidden ${
                  isActive
                    ? "border-[#38BDF8]/50 bg-[#121723]"
                    : "border-white/[0.08] bg-[#0D1017] hover:border-white/[0.16] hover:bg-[#121620]"
                }`}
              >
                <div className="flex items-center justify-between mb-3 w-full">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-white text-[#07080D]"
                        : "bg-white/[0.04] border border-white/[0.08] text-[#38BDF8]"
                    }`}
                  >
                    <StepIcon className="text-base" />
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold transition-colors ${
                      isActive ? "text-[#38BDF8]" : "text-slate-500"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <div className="w-full">
                  <h3
                    className={`text-xs sm:text-sm font-semibold leading-snug transition-colors line-clamp-2 ${
                      isActive ? "text-white" : "text-slate-300 group-hover:text-white"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-mono mt-1.5 text-slate-500">
                    {item.duration}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Active Step Detail Card */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-white/[0.09] bg-[#0D1017] p-6 sm:p-10 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left Overview */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <span className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-[#38BDF8]/10 border border-[#38BDF8]/20 px-3 text-[11px] font-mono font-semibold text-[#38BDF8]">
                      <Icon className="text-xs" />
                      <span>STAGE {current.step}</span>
                    </span>
                    <span className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] px-3 text-[11px] font-mono text-slate-300">
                      <HiClock className="text-slate-400 text-xs" />
                      <span>{current.duration}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] leading-tight">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#38BDF8] font-medium mt-1">
                    {current.tagline}
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed font-normal">
                    {current.description}
                  </p>

                  {/* Deliverables List */}
                  <div className="mt-8">
                    <h4 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-3">
                      Key Milestone Deliverables
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
                      {current.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 h-full rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-xs sm:text-sm text-slate-300"
                        >
                          <HiCheckCircle className="text-emerald-400 text-base shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Stack & CTA Box */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
                      <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#00D2FF]">
                        Tooling &amp; Stack
                      </span>
                      <span className="text-[11px] text-slate-500 font-mono">Stage {current.step}/05</span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {current.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-mono text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
                        <HiSparkles className="text-[#00D2FF]" />
                        <span>NexoraLab Quality Gate</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Every milestone passes automated regression suites, peer code reviews, and stakeholder sign-off before advancing.
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/[0.07]">
                    <button
                      onClick={openQuoteModal}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-6 py-3.5 text-xs sm:text-sm font-bold transition hover:bg-slate-200 active:scale-[0.98] cursor-pointer"
                    >
                      <span>Start Discovery Phase</span>
                      <HiArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Process;