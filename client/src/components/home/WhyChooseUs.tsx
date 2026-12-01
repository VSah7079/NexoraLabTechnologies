import React from "react";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiCpuChip,
  HiRocketLaunch,
  HiShieldCheck,
  HiUserGroup,
  HiClock,
  HiCheckCircle,
  HiDocumentCheck,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const engagementModels = [
  {
    icon: HiRocketLaunch,
    number: "01",
    title: "Fixed-Scope MVP & Project Build",
    bestFor: "Startups & defined product launches",
    billing: "Milestone-Based",
    desc: "Ideal when requirements are clear. We lock in an exact architecture, delivery timeline, and fixed cost upfront with staged milestone approvals.",
    bullets: [
      "Detailed SRS & UI/UX wireframes first",
      "Fixed budget with zero surprise overruns",
      "Full source code transfer on completion",
    ],
  },
  {
    icon: HiUserGroup,
    number: "02",
    title: "Dedicated Development Team",
    bestFor: "Growing SaaS & ongoing roadmaps",
    billing: "Monthly Retainer",
    desc: "A self-managed cross-functional pod (Full-Stack, Mobile, UI/UX, QA & PM) embedded directly into your Slack, Jira, and weekly release cadence.",
    bullets: [
      "Direct communication with your engineers",
      "Flexible backlog prioritization every sprint",
      "Scale team headcount up or down monthly",
    ],
  },
  {
    icon: HiCpuChip,
    number: "03",
    title: "IT Staff Augmentation",
    bestFor: "Internal engineering teams scaling fast",
    billing: "Per-Engineer Monthly",
    desc: "Bridge critical skill gaps within 48–72 hours. Integrate our pre-vetted React, Node.js, Python, Flutter, or DevOps specialists into your team.",
    bullets: [
      "Zero recruitment or payroll overhead",
      "Time-zone overlap across India, EU & US",
      "NDA-protected senior-level contributors",
    ],
  },
  {
    icon: HiShieldCheck,
    number: "04",
    title: "Modernization & Product Rescue",
    bestFor: "Legacy platforms & technical debt",
    billing: "Audit + Sprint Retainer",
    desc: "Fix stalled third-party builds, refactor unstable monoliths into scalable microservices, optimize cloud bills, and establish CI/CD reliability.",
    bullets: [
      "Codebase, DB & security vulnerability audit",
      "Zero-downtime cloud & version upgrades",
      "Long-term 24/7 SLA maintenance coverage",
    ],
  },
];

const guarantees = [
  { icon: HiDocumentCheck, label: "Strict Bilateral NDA", sub: "Signed before discovery begins" },
  { icon: HiShieldCheck, label: "100% IP Ownership", sub: "Full Git repo & commercial rights" },
  { icon: HiClock, label: "2-Week Agile Sprints", sub: "Live staging demos every Friday" },
  { icon: HiCheckCircle, label: "30-Day Bug Warranty", sub: "Post-launch stabilization included" },
];

const WhyChooseUs: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <section id="why-choose-us" className="relative overflow-hidden bg-transparent py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
              <span>Flexible Engagement Models</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
              How companies work{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                with NexoraLab
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
              Choose an engagement structure tailored to your product stage—whether shipping an urgent 6-week MVP or scaling a dedicated software squad.
            </p>
          </div>

          <button
            onClick={openQuoteModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-6 py-3.5 text-xs sm:text-sm font-bold transition hover:bg-slate-200 cursor-pointer shrink-0 w-full sm:w-auto"
          >
            <span>Compare Models With Us</span>
            <HiArrowRight className="text-base" />
          </button>
        </div>

        {/* 4 Engagement Model Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {engagementModels.map((model, idx) => {
            const Icon = model.icon;
            return (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.35 }}
                className="group relative rounded-2xl border border-white/[0.08] bg-[#0D1017] p-6 sm:p-8 transition-all duration-200 hover:border-white/[0.18] flex flex-col justify-between h-full shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#38BDF8]">
                        <Icon className="text-lg" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        MODEL {model.number}
                      </span>
                    </div>
                    <span className="rounded-md border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2.5 py-1 text-[11px] font-mono font-semibold text-[#38BDF8]">
                      {model.billing}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#38BDF8] transition-colors font-['Outfit']">
                    {model.title}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400 mt-1">
                    Best for: {model.bestFor}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {model.desc}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-white/[0.07] space-y-2.5 text-xs text-slate-300">
                  {model.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2">
                      <HiCheckCircle className="text-[#38BDF8] text-sm shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Agency Guarantee Bar */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0D1017] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          {guarantees.map((g, idx) => {
            const GIcon = g.icon;
            return (
              <div key={idx} className="p-5 flex items-center gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#38BDF8]">
                  <GIcon className="text-base" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{g.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{g.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
