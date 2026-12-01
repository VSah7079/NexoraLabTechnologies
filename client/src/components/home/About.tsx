import React from "react";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiShieldCheck,
  HiCheckBadge,
  HiCpuChip,
  HiCloudArrowUp,
  HiRocketLaunch,
  HiMapPin,
  HiUserGroup,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";

const reasonCards = [
  {
    icon: HiCpuChip,
    iconColor: "text-[#38BDF8]",
    badge: "01",
    title: "Architecture-First Engineering",
    desc: "Clean, modular web, mobile, and API architectures built to handle growth cleanly—no spaghetti code or costly rewrites six months post-launch.",
  },
  {
    icon: HiCloudArrowUp,
    iconColor: "text-[#38BDF8]",
    badge: "02",
    title: "Cloud, DevOps & CI/CD Rigor",
    desc: "Automated test suites, containerization with Docker/Kubernetes, and AWS/GCP deployments engineered for sub-50ms response and zero-downtime updates.",
  },
  {
    icon: HiRocketLaunch,
    iconColor: "text-[#38BDF8]",
    badge: "03",
    title: "Full Lifecycle Under One Roof",
    desc: "Discovery, interactive Figma UX design, frontend/backend development, QA automation, app store launch, and 24/7 SLA maintenance with one cohesive team.",
  },
  {
    icon: HiShieldCheck,
    iconColor: "text-emerald-400",
    badge: "04",
    title: "Strict NDA & 100% IP Ownership",
    desc: "Full Git repository access from Day 1, clear milestone billing, and 100% source code and commercial IP rights transferred cleanly to your organization.",
  },
];

const About: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <section id="partner" className="relative overflow-hidden bg-transparent py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Split Header Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text Side */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8] mb-4">
              <span>About NexoraLab</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1] tracking-[-0.03em] font-['Outfit']">
              A dedicated software partner—{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                built for predictable shipping
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              NexoraLab Technologies is a full-cycle software development agency helping founders, scaleups, and enterprises plan, design, build, and maintain reliable digital products without the friction of managing fragmented contractors.
            </p>

            <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              Every project is led by a principal engineer and project manager running disciplined <strong className="text-slate-200 font-semibold">2-week Agile sprints</strong>, real staging demos, and direct communication on Slack, Jira, and WhatsApp.
            </p>

            <div className="mt-8">
              <button
                onClick={openQuoteModal}
                className="inline-flex items-center gap-2 rounded-xl bg-white text-[#07080D] px-6 py-3.5 text-sm font-bold transition-all duration-200 hover:bg-slate-200 active:scale-[0.98] cursor-pointer"
              >
                <span>Talk to a Solutions Architect</span>
                <HiArrowRight className="text-base" />
              </button>
            </div>
          </div>

          {/* Right Agency Manifesto Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D1017] p-7 sm:p-8 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
                    Delivery Standards
                  </div>
                  <h3 className="text-xl font-bold text-white mt-1 font-['Outfit']">
                    How NexoraLab Operates
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-[#38BDF8] border border-white/[0.08]">
                  <HiUserGroup className="text-lg" />
                </div>
              </div>

              <div className="my-6 space-y-4">
                <div className="flex items-start gap-3">
                  <HiShieldCheck className="text-[#38BDF8] text-lg shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">Senior-Led Engineering Pods</div>
                    <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">Matched Product Manager, UI/UX Designer, Full-Stack Engineers &amp; QA Analyst</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HiCpuChip className="text-[#38BDF8] text-lg shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">Clean Code &amp; Automated QA</div>
                    <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">Peer-reviewed pull requests, OWASP security checks &amp; CI/CD test automation</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HiCheckBadge className="text-[#38BDF8] text-lg shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">30-Day Post-Launch Warranty</div>
                    <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">Complimentary stabilization support after go-live plus optional 24/7 SLA retainers</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400 font-mono">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <HiMapPin className="text-[#38BDF8]" />
                  Siwan, Bihar • India HQ
                </span>
                <span className="text-emerald-400">Global Clients</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Architectural Pill Cards */}
        <div className="mt-16 rounded-2xl border border-white/[0.08] bg-[#0D1017] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          {reasonCards.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.35 }}
                className="group p-6 sm:p-7 flex flex-col justify-between transition-colors hover:bg-white/[0.02]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] ${item.iconColor}`}>
                      <Icon className="text-lg" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500 group-hover:text-[#38BDF8] transition-colors">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-white group-hover:text-[#38BDF8] transition-colors font-['Outfit']">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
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
