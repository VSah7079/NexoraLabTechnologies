import React from "react";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiCpuChip,
  HiRocketLaunch,
  HiShieldCheck,
  HiCloudArrowUp,
  HiUserGroup,
  HiClock,
  HiSparkles,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const reasons = [
  {
    icon: HiCpuChip,
    number: "01",
    title: "Proprietary AI Intelligence",
    desc: "In-house expertise in sub-15ms semantic OCR resume parsing, automated ATS scoring, dynamic skill gap radars, and LLM automation fine-tuned for enterprise production.",
    color: "from-cyan-500/20 to-blue-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: HiRocketLaunch,
    number: "02",
    title: "High-Velocity Sprint Delivery",
    desc: "Agile 2-week sprint cycles with continuous integration, automated unit and regression testing, and guaranteed on-time milestone delivery with zero scope drift.",
    color: "from-blue-500/20 to-indigo-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: HiShieldCheck,
    number: "03",
    title: "100% IP & Source Code Transfer",
    desc: "You retain full intellectual property rights, repository ownership, custom licenses, and strict non-disclosure agreement (NDA) legal protection upon project handover.",
    color: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-400",
  },
  {
    icon: HiCloudArrowUp,
    number: "04",
    title: "Scalable Cloud Architecture",
    desc: "Distributed microservices engineered with AWS EKS, Docker, Kubernetes, and Redis caching for sub-20ms response latencies and a strict 99.99% uptime guarantee.",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: HiUserGroup,
    number: "05",
    title: "Flexible Engagement Frameworks",
    desc: "Choose between fixed-scope milestone delivery, dedicated senior full-stack developer pods, or on-demand hourly engineering support with zero overhead friction.",
    color: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: HiClock,
    number: "06",
    title: "Global 24/7 SLA & SRE Support",
    desc: "Round-the-clock infrastructure telemetry monitoring with Prometheus, proactive security patches, automated backups, and guaranteed emergency response under 15 minutes.",
    color: "from-rose-500/20 to-red-500/20",
    iconColor: "text-rose-400",
  },
];

const WhyChooseUs: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <section id="why-choose-us" className="relative overflow-hidden bg-transparent py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
            <span>Why Partner With Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
            Why high-growth companies{" "}
            <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
              choose NexoraLab
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
            Product design discipline, full-stack engineering rigor, and practical AI automation built to drive measurable business value.
          </p>
        </div>

        {/* 6-Grid Feature Matrix */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                className="group relative rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 p-7 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.16] hover:bg-[#0d1426] flex flex-col justify-between h-full shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08]">
                      <Icon className={`text-lg ${item.iconColor}`} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-500 group-hover:text-[#00D2FF] transition">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white group-hover:text-[#00D2FF] transition-colors leading-snug font-['Outfit']">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={openQuoteModal}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-7 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,102,255,0.45)] transition hover:brightness-110 active:scale-[0.98] cursor-pointer"
          >
            <span>Consult Our Solutions Architects</span>
            <HiArrowRight className="text-base" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

