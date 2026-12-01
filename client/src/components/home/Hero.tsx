import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiArrowRight,
  HiCheckCircle,
  HiCommandLine,
  HiDevicePhoneMobile,
  HiCloud,
  HiUserGroup,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const coreCapabilities = [
  {
    icon: HiCommandLine,
    title: "Web & SaaS Platforms",
    desc: "Custom dashboards, multi-tenant SaaS & high-speed portals in React, Next.js & Node.js.",
    path: "/services#software",
  },
  {
    icon: HiDevicePhoneMobile,
    title: "Mobile App Development",
    desc: "Native & cross-platform iOS and Android apps built with Flutter, React Native & Swift.",
    path: "/services#mobile",
  },
  {
    icon: HiCloud,
    title: "Cloud, DevOps & ERP",
    desc: "Custom CRM/ERP workflows, microservices & multi-region AWS/Kubernetes scaling.",
    path: "/services#cloud",
  },
  {
    icon: HiUserGroup,
    title: "Dedicated Dev Teams",
    desc: "Senior full-stack, UI/UX, QA & DevOps pods integrated into your sprint workflow.",
    path: "/services#software",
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

  return (
    <section className="relative w-full overflow-hidden pt-36 sm:pt-40 md:pt-44 pb-16 sm:pb-24 bg-transparent border-b border-white/[0.06]">
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Studio Hero */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0D1017] px-4 py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-[#38BDF8]"
          >
            <span>Custom Software &amp; Product Engineering Agency</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[66px] font-bold text-white tracking-[-0.03em] leading-[1.08] font-['Outfit']"
          >
            We engineer{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
              custom software
            </span>{" "}
            <br className="hidden sm:inline" />
            that scales your business
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto"
          >
            Partner with senior full-stack engineers, product designers, and DevOps architects to build custom web apps, mobile platforms, enterprise ERP/CRM systems, and dedicated engineering pods.
          </motion.p>

          {/* Centered Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-2"
          >
            <button
              onClick={openQuoteModal}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:bg-slate-200 active:scale-[0.98] cursor-pointer"
            >
              <span>Get Free Project Estimate</span>
              <HiArrowRight className="text-base" />
            </button>

            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#0D1017] px-7 py-3.5 text-sm font-semibold text-slate-200 transition-all duration-200 hover:border-white/[0.25] hover:text-white"
            >
              <span>View Case Studies</span>
            </Link>
          </motion.div>

          {/* Guarantees Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400"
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

        {/* 4 Core Software Agency Capability Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
        >
          {coreCapabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <Link
                key={idx}
                to={cap.path}
                className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0D1017] p-5 sm:p-6 transition-all duration-200 hover:border-[#38BDF8]/40 hover:bg-[#121621]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#38BDF8]">
                      <Icon className="text-lg" />
                    </div>
                    <HiArrowRight className="text-sm text-slate-500 group-hover:text-[#38BDF8] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h2 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors font-['Outfit']">
                    {cap.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </motion.div>

        {/* Bottom Architectural Stat Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.34 }}
          className="mt-5 rounded-2xl border border-white/[0.08] bg-[#0D1017] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]"
        >
          {agencyStats.map((stat, idx) => (
            <div key={idx} className="p-5 sm:p-6 text-center lg:text-left">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-['Outfit']">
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
