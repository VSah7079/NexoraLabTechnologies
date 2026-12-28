import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiArrowRight,
  HiArrowUpRight,
  HiCheckCircle,
  HiSparkles,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";
import {
  cloudSaasImg,
  mobileFintechImg,
  aiSolutionsImg,
} from "@/assets/images";

const stats = [
  { value: "60+", label: "Products Shipped", note: "Web, Mobile & SaaS" },
  { value: "98.6%", label: "On-Time Delivery", note: "Sprint-tracked milestones" },
  { value: "4.9/5", label: "Client Rating", note: "Across global founders" },
  { value: "100%", label: "Code & IP Ownership", note: "Clean repo handover" },
];

const Hero: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Editorial Copy */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(10,15,31,0.04)]"
            >
              <span className="flex h-2 w-2 rounded-full bg-[#10B981]" />
              <span className="text-[11.5px] font-semibold text-[#0A0F1F]">
                Booking Q1 &amp; Q2 builds
              </span>
              <span className="text-[#CBD5E1]">|</span>
              <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#0052FF]">
                Product Studio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="text-[42px] sm:text-[54px] lg:text-[62px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.03] font-['Space_Grotesk']"
            >
              Software built to{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(120deg, #00A8FF 0%, #0052FF 48%, #5B2EFF 100%)",
                }}
              >
                ship fast
              </span>{" "}
              and scale cleanly.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-base sm:text-[17.5px] text-[#475569] leading-[1.65] max-w-xl"
            >
              NexoraLab Technologies partners with ambitious startups and
              growing businesses to design, engineer, and launch custom web
              platforms, mobile apps, cloud backends, and practical AI systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
            >
              <button
                onClick={openQuoteModal}
                className="nx-btn-primary px-7 py-3.5 text-[14.5px]"
              >
                <span>Start Your Project</span>
                <HiArrowRight className="text-base" />
              </button>

              <Link
                to="/portfolio"
                className="nx-btn-secondary px-7 py-3.5 text-[14.5px]"
              >
                <span>Explore Selected Work</span>
                <HiArrowUpRight className="text-sm text-[#64748B]" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[12.5px] font-medium text-[#475569]"
            >
              {[
                "NDA-protected discovery",
                "Weekly live product demos",
                "Transparent fixed or sprint pricing",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <HiCheckCircle className="text-[#0052FF] text-base shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Architectural Product Showcase Stack (Logo pixel-ribbon inspired) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-6 relative"
          >
            {/* Dissolving pixel accent cluster echoing NexoraIcon.png */}
            <div
              className="hidden sm:grid grid-cols-4 gap-1.5 absolute -top-5 -right-3 z-20"
              aria-hidden="true"
            >
              {[0, 0, 1, 2, 0, 1, 3, 0, 2, 0, 0, 1].map((v, i) => (
                <span
                  key={i}
                  className="h-3.5 w-3.5 rounded-[3px]"
                  style={{
                    backgroundColor:
                      v === 1
                        ? "#00B8FF"
                        : v === 2
                        ? "#0052FF"
                        : v === 3
                        ? "#5B2EFF"
                        : "transparent",
                    opacity: v === 0 ? 0 : 0.9,
                  }}
                />
              ))}
            </div>

            <div className="relative rounded-3xl border border-[#E2E8F0] bg-[#F6F8FC] p-3.5 sm:p-4 shadow-[0_28px_64px_-24px_rgba(10,15,31,0.18)]">
              {/* Primary Browser Frame */}
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                <div className="flex items-center justify-between border-b border-[#EEF2F6] bg-[#FAFCFF] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" />
                  </div>
                  <span className="text-[10.5px] font-mono text-[#64748B]">
                    nexoralab.studio / flagship-release
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-[#059669]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    LIVE
                  </span>
                </div>

                <div className="relative h-56 sm:h-64 overflow-hidden bg-[#0A0F1F]">
                  <img
                    src={cloudSaasImg}
                    alt="Enterprise SaaS platform engineered by NexoraLab"
                    className="h-full w-full object-cover opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B18]/85 via-[#070B18]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-md bg-white/15 backdrop-blur-md px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.1em] text-white">
                        SaaS Platform
                      </span>
                      <p className="mt-1.5 text-sm sm:text-base font-bold text-white font-['Space_Grotesk']">
                        Multi-Tenant Operations &amp; Analytics Suite
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex shrink-0 rounded-lg bg-[#0052FF] px-3 py-1.5 text-[11px] font-semibold text-white">
                      99.98% Uptime
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom 2 compact product previews */}
              <div className="mt-3.5 grid grid-cols-2 gap-3.5">
                <Link
                  to="/portfolio"
                  className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all hover:border-[#0052FF]/40 hover:shadow-md"
                >
                  <div className="relative h-28 overflow-hidden bg-[#0A0F1F]">
                    <img
                      src={mobileFintechImg}
                      alt="Fintech mobile app UI"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#0052FF]">
                      iOS &amp; Android
                    </p>
                    <p className="mt-0.5 text-xs sm:text-[13px] font-bold text-[#0A0F1F] truncate">
                      PayFlow Mobile Wallet
                    </p>
                  </div>
                </Link>

                <Link
                  to="/resume-analyzer"
                  className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all hover:border-[#5B2EFF]/40 hover:shadow-md"
                >
                  <div className="relative h-28 overflow-hidden bg-[#0A0F1F]">
                    <img
                      src={aiSolutionsImg}
                      alt="AI talent intelligence system"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.1em] text-[#5B2EFF]">
                      <HiSparkles className="text-[11px]" />
                      AI Engine
                    </p>
                    <p className="mt-0.5 text-xs sm:text-[13px] font-bold text-[#0A0F1F] truncate">
                      Smart ATS &amp; Hiring Suite
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Hairline Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 border-t border-[#E2E8F0] pt-8 gap-y-6 gap-x-8"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-[#0A0F1F] font-['Space_Grotesk']">
                {stat.value}
              </div>
              <div className="mt-1 text-[13px] font-semibold text-[#0052FF]">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-[#64748B]">{stat.note}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
