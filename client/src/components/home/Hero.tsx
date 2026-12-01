import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiArrowRight,
  HiRocketLaunch,
  HiShieldCheck,
  HiSparkles,
  HiCpuChip,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const techPills = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Python / FastAPI",
  "AWS Cloud & EKS",
  "Docker & Kubernetes",
];

const stats = [
  {
    number: "250+",
    label: "Shipped Systems",
    sublabel: "Web, Mobile & Cloud Platforms",
    icon: HiRocketLaunch,
    iconColor: "text-[#00D2FF]",
  },
  {
    number: "99.4%",
    label: "AI Accuracy SLA",
    sublabel: "Benchmarked Production Models",
    icon: HiSparkles,
    iconColor: "text-[#3B82F6]",
  },
  {
    number: "100%",
    label: "IP & Code Ownership",
    sublabel: "Full Repository Handover",
    icon: HiCpuChip,
    iconColor: "text-[#00D2FF]",
  },
  {
    number: "99.99%",
    label: "Uptime Guarantee",
    sublabel: "24/7 DevOps & SRE Monitoring",
    icon: HiShieldCheck,
    iconColor: "text-emerald-400",
  },
];

const Hero: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden pt-32 sm:pt-36 md:pt-40 pb-20 md:pb-24 flex items-center bg-transparent">
      {/* Subtle Top Radial Spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[#0066FF]/[0.08] blur-[160px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Minimalist Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] text-slate-300 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
              <span className="text-white font-semibold">NexoraLab</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-400">Software &amp; AI Engineering Studio</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-bold text-white tracking-[-0.03em] leading-[1.08] font-['Outfit']"
            >
              Engineering resilient{" "}
              <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#00D2FF] via-[#3B82F6] to-[#0066FF] bg-clip-text text-transparent">
                software &amp; AI systems
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal max-w-2xl"
            >
              We design and ship mission-critical web platforms, cross-platform mobile apps, scalable cloud architectures, and custom AI automation for startups and enterprises worldwide.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <button
                onClick={openQuoteModal}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.4),0_10px_28px_-8px_rgba(0,102,255,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] cursor-pointer"
              >
                <span>Start a Project</span>
                <HiArrowRight className="text-base" />
              </button>

              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-200 hover:border-white/[0.2] hover:bg-white/[0.06] hover:text-white"
              >
                <span>Explore Case Studies</span>
              </Link>
            </motion.div>

            {/* Core Stack Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="pt-4 border-t border-white/[0.06]"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 block mb-3">
                Core Production Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {techPills.map((pill, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/[0.18] hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#00D2FF]" />
                    {pill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Linear-style Live Architecture Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl border border-white/[0.1] bg-[#0a0f1d]/90 p-6 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl overflow-hidden">
              {/* Top Window Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    nexora-cloud-prod
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/[0.08] border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-mono font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  99.99% Uptime
                </span>
              </div>

              {/* Telemetry Rows */}
              <div className="py-5 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                  <span className="text-slate-300">API Gateway &amp; Edge</span>
                  <span className="text-emerald-400 font-semibold">14.2ms • 200 OK</span>
                </div>

                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                  <span className="text-slate-300">Kubernetes Mesh</span>
                  <span className="text-[#00D2FF] font-semibold">12 Nodes • Active</span>
                </div>

                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                  <span className="text-slate-300">Vector &amp; AI Inference</span>
                  <span className="text-blue-400 font-semibold">99.4% Benchmark</span>
                </div>
              </div>

              {/* SLA Progress Bar */}
              <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-4">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300">
                    Enterprise Reliability SLA
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-[#00D2FF]">
                    ISO &amp; SOC2 Ready
                  </span>
                </div>
                <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#0066FF] to-[#00D2FF] w-[99.4%] rounded-full" />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mt-2.5">
                  <span>Latency &lt; 20ms</span>
                  <span>100% IP Ownership</span>
                </div>
              </div>

              {/* Bottom Action Strip */}
              <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                <div className="text-left">
                  <span className="text-[11px] text-slate-500 block">
                    Planning a build?
                  </span>
                  <span className="text-xs font-semibold text-white">
                    Get a 24-hr technical estimate
                  </span>
                </div>
                <button
                  onClick={openQuoteModal}
                  className="rounded-lg bg-white text-[#050814] px-3.5 py-2 text-xs font-semibold transition hover:bg-slate-200 cursor-pointer shrink-0"
                >
                  Consult Architects →
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4-Column Bento Stat Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 p-5 sm:p-6 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.16] hover:bg-[#0d1426] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </span>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08]">
                    <Icon className={`text-base ${stat.iconColor}`} />
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-['Outfit']">
                    {stat.number}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 font-normal">
                    {stat.sublabel}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
