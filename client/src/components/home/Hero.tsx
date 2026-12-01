import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiArrowRight,
  HiCheckCircle,
  HiCommandLine,
  HiDevicePhoneMobile,
  HiBuildingOffice2,
  HiUserGroup,
  HiShieldCheck,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const engagementScopes = [
  {
    id: "saas",
    label: "Custom Web & SaaS",
    timeline: "4–8 Weeks MVP",
    stack: "React, Next.js, TypeScript, Node.js, PostgreSQL",
    deliverable: "Multi-tenant web app, admin panel, billing & deployment",
    icon: HiCommandLine,
  },
  {
    id: "mobile",
    label: "Mobile App Development",
    timeline: "6–10 Weeks Launch",
    stack: "Flutter, React Native, Swift (iOS), Kotlin (Android)",
    deliverable: "Store-ready iOS & Android apps with real-time backend sync",
    icon: HiDevicePhoneMobile,
  },
  {
    id: "enterprise",
    label: "Enterprise ERP / CRM",
    timeline: "8–14 Weeks Rollout",
    stack: "Microservices, Python/FastAPI, AWS EKS, Redis, Kafka",
    deliverable: "Role-based workflows, API integrations & legacy migration",
    icon: HiBuildingOffice2,
  },
  {
    id: "dedicated",
    label: "Dedicated Dev Teams",
    timeline: "48–72 Hr Onboarding",
    stack: "Senior Full-Stack, UI/UX, QA & DevOps Engineers",
    deliverable: "Embedded monthly engineering pod inside your Slack & Jira",
    icon: HiUserGroup,
  },
];

const agencyStats = [
  { number: "250+", label: "Custom Systems Shipped", detail: "Web, Mobile & Enterprise Platforms" },
  { number: "98%", label: "On-Time Sprint Delivery", detail: "Fixed Milestones & Weekly Demos" },
  { number: "120+", label: "Global Clients Served", detail: "Startups to Enterprise Teams" },
  { number: "100%", label: "IP & Source Ownership", detail: "NDA Protected • Full Repo Transfer" },
];

const Hero: React.FC = () => {
  const { openQuoteModal } = useModal();
  const [selectedScope, setSelectedScope] = useState(0);
  const current = engagementScopes[selectedScope];

  return (
    <section className="relative w-full overflow-hidden pt-32 sm:pt-36 md:pt-40 pb-16 sm:pb-20 bg-transparent border-b border-white/[0.06]">
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Agency Manifesto & CTAs */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2.5 border-l-2 border-[#38BDF8] pl-3 text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-slate-300"
            >
              <span>Custom Software &amp; Product Engineering Agency</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[62px] font-black text-white tracking-[-0.035em] leading-[1.06] font-['Outfit']"
            >
              We engineer{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                custom software
              </span>{" "}
              that scales your business.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl"
            >
              Partner with senior full-stack engineers, product designers, and DevOps architects to build custom web apps, mobile platforms, enterprise ERP/CRM systems, and dedicated engineering pods.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <button
                onClick={openQuoteModal}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-6 py-3.5 text-sm font-bold transition-all duration-200 hover:bg-slate-200 active:scale-[0.98] cursor-pointer"
              >
                <span>Get Free Project Estimate</span>
                <HiArrowRight className="text-base" />
              </button>

              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#0D1017] px-6 py-3.5 text-sm font-semibold text-slate-200 transition-all duration-200 hover:border-white/[0.25] hover:text-white"
              >
                <span>View Case Studies</span>
              </Link>
            </motion.div>

            {/* Guarantees Inline Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400"
            >
              {[
                "Bilateral NDA on First Call",
                "Fixed Scope or Monthly Retainer",
                "Weekly Live Sprint Demos",
              ].map((item, i) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <HiCheckCircle className="text-[#38BDF8] text-sm shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive Agency Scope Explorer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/[0.1] bg-[#0D1017] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)]">
              {/* Top Panel Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#38BDF8] block">
                    Engagement Blueprint
                  </span>
                  <h2 className="text-sm font-bold text-white mt-0.5">
                    Select what you want to build
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-1 text-[10px] font-mono font-semibold text-emerald-400">
                  <HiShieldCheck className="text-xs" />
                  100% IP Safe
                </span>
              </div>

              {/* Scope Selector Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 py-4">
                {engagementScopes.map((scope, idx) => {
                  const Icon = scope.icon;
                  const active = selectedScope === idx;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => setSelectedScope(idx)}
                      className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? "border-[#38BDF8]/60 bg-[#2563EB]/15 text-white"
                          : "border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/[0.15] hover:text-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={`text-base shrink-0 ${active ? "text-[#38BDF8]" : "text-slate-400"}`} />
                        <span className="text-xs font-semibold truncate">{scope.label}</span>
                      </div>
                      <span className="block mt-1 font-mono text-[10px] text-slate-500">
                        {scope.timeline}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Scope Details */}
              <div className="rounded-xl border border-white/[0.08] bg-[#07080D] p-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-mono text-[11px]">Primary Stack</span>
                  <span className="text-white font-medium text-right">{current.stack}</span>
                </div>
                <div className="pt-2 border-t border-white/[0.06] flex items-start justify-between gap-3">
                  <span className="text-slate-400 font-mono text-[11px] shrink-0">Deliverables</span>
                  <span className="text-slate-300 text-right leading-snug">{current.deliverable}</span>
                </div>
              </div>

              {/* Action Strip */}
              <div className="mt-4 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-slate-400 block">Proposal &amp; Timeline</span>
                  <span className="text-xs font-semibold text-white">Delivered within 24 hours</span>
                </div>
                <button
                  onClick={openQuoteModal}
                  className="rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 text-xs font-semibold transition cursor-pointer shrink-0"
                >
                  Request Estimate →
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Stat Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="mt-14 sm:mt-16 rounded-2xl border border-white/[0.08] bg-[#0D1017] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]"
        >
          {agencyStats.map((stat, idx) => (
            <div key={idx} className="p-5 sm:p-6">
              <div className="text-2xl sm:text-3xl font-black text-white tracking-tight font-['Outfit']">
                {stat.number}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#38BDF8]">{stat.label}</div>
              <div className="mt-0.5 text-[11px] text-slate-500">{stat.detail}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
