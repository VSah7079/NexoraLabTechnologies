import React from "react";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiShieldCheck,
  HiSparkles,
  HiCheckBadge,
  HiCpuChip,
  HiCloudArrowUp,
  HiRocketLaunch,
  HiMapPin,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const reasonCards = [
  {
    icon: HiCpuChip,
    iconColor: "text-[#00D2FF]",
    badge: "01",
    title: "AI-First Engineering",
    desc: "Proprietary AI pipelines, neural resume parsing, semantic vector embeddings, and LLM automation engineered for production workloads.",
  },
  {
    icon: HiCloudArrowUp,
    iconColor: "text-[#3B82F6]",
    badge: "02",
    title: "Enterprise Cloud & Microservices",
    desc: "Battle-tested cloud architectures on AWS, Azure, and Kubernetes engineered to sustain high concurrency with sub-15ms response latency.",
  },
  {
    icon: HiRocketLaunch,
    iconColor: "text-[#00D2FF]",
    badge: "03",
    title: "Full Product Lifecycle",
    desc: "From initial discovery and interactive Figma prototypes to full-stack code delivery, continuous testing, and 24/7 SLA maintenance.",
  },
  {
    icon: HiShieldCheck,
    iconColor: "text-emerald-400",
    badge: "04",
    title: "100% IP & Code Ownership",
    desc: "Strict non-disclosure agreements (NDA), transparent milestone deliverables, and complete intellectual property ownership transferred to you.",
  },
];

const About: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <section id="partner" className="relative overflow-hidden bg-transparent py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Split Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text Side */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF] mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
              <span>About NexoraLab</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
              Engineering scalable software and{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                AI systems
              </span>{" "}
              built for enterprise impact
            </h2>

            <p className="mt-5 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              NexoraLab Technologies is a software engineering and AI agency dedicated to building high-velocity web platforms, mobile applications, distributed backends, and smart automation tools.
            </p>

            <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              Guided by <strong className="text-slate-200 font-semibold">Innovate • Build • Elevate</strong>, we partner closely with founders and engineering leaders to turn complex requirements into dependable digital products.
            </p>

            <div className="mt-8">
              <button
                onClick={openQuoteModal}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.4),0_8px_24px_-6px_rgba(0,102,255,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] cursor-pointer"
              >
                <span>Talk to Our Solutions Architect</span>
                <HiArrowRight className="text-base" />
              </button>
            </div>
          </div>

          {/* Right Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0f1d]/90 p-7 sm:p-8 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
              <div className="flex items-center justify-between pb-6 border-b border-white/[0.07]">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
                    Engineering Standard
                  </div>
                  <h3 className="text-xl font-bold text-white mt-1 font-['Outfit']">
                    NexoraLab Technologies
                  </h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] text-[#00D2FF] border border-white/[0.08]">
                  <HiSparkles className="text-xl" />
                </div>
              </div>

              <div className="my-6 space-y-4">
                <div className="flex items-start gap-3">
                  <HiShieldCheck className="text-[#00D2FF] text-lg shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">ISO Quality &amp; Data Security</div>
                    <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">Strict code reviews, automated CI/CD security audits &amp; GDPR-ready systems</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HiCpuChip className="text-[#00D2FF] text-lg shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">Proprietary AI Suite</div>
                    <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">Production-grade neural ATS analyzers, mock interview bots &amp; workflow AI</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HiCheckBadge className="text-[#00D2FF] text-lg shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">Dedicated Engineering Pods</div>
                    <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">Pre-vetted senior full-stack, cloud &amp; AI developers aligned to your roadmap</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs text-slate-400 font-mono">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <HiMapPin className="text-[#00D2FF]" />
                  Siwan, Bihar • Global Hub
                </span>
                <span className="text-[#00D2FF]">24/7 SLA Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Reason Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {reasonCards.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="group relative flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 p-6 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.16] hover:bg-[#0d1426] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] ${item.iconColor}`}>
                      <Icon className="text-lg" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500 group-hover:text-[#00D2FF] transition-colors">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-white group-hover:text-[#00D2FF] transition-colors font-['Outfit']">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
