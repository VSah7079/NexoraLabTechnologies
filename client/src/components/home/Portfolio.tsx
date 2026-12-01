import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight, HiCheckBadge, HiShieldCheck, HiBolt } from "react-icons/hi2";

const caseStudies = [
  {
    id: "01",
    tabTitle: "01 FinTech Core Platform",
    tag: "Web & Mobile FinTech • Next.js, Node.js & PostgreSQL",
    title: "Multi-currency digital wallet, merchant settlement & automated KYC platform",
    challenge:
      "A fast-growing payments startup needed a unified web merchant portal and mobile wallet capable of handling high-volume ledger transactions with strict auditability and fast KYC verification.",
    solution:
      "NexoraLab architected an ACID-compliant ledger microservice on PostgreSQL & Redis, coupled with a Next.js merchant dashboard, Flutter mobile apps, and real-time webhook orchestration.",
    result:
      "Processed 1.2M+ monthly digital transactions cleanly, reduced onboarding KYC drop-off by 60%, and cut merchant settlement reconciliation time from 4 hours to real time.",
    metrics: ["1.2M+ Monthly Txns", "-60% Onboarding Drop-Off", "PCI-DSS Aligned"],
  },
  {
    id: "02",
    tabTitle: "02 Synapse Cloud Modernization",
    tag: "Cloud & Microservices • AWS EKS, Docker & Go",
    title: "High-throughput SaaS migration from legacy monolith to resilient cloud microservices",
    challenge:
      "A B2B SaaS platform experienced 504 timeouts during peak traffic surges, rising cloud hosting bills, and fragile weekly releases that disrupted active enterprise customers.",
    solution:
      "We refactored the legacy monolith into 18 auto-scaling Kubernetes microservices on AWS EKS with Redis caching, Kafka queues, and zero-downtime blue/green CI/CD pipelines.",
    result:
      "Maintained 99.99% production uptime over 12 consecutive months, lowered monthly AWS compute costs by 64%, and achieved sub-15ms median API response times.",
    metrics: ["99.99% Uptime SLA", "-64% AWS Cloud Spend", "Sub-15ms API Latency"],
  },
  {
    id: "03",
    tabTitle: "03 Telehealth Patient Suite",
    tag: "HealthTech Mobile • Flutter, WebRTC & Node.js",
    title: "Encrypted doctor video consultations, EHR portal & instant appointment mobile app",
    challenge:
      "Multi-specialty clinics struggled with fragmented systems for patient booking, diagnostics PDF sharing, prescriptions, and follow-up virtual consultations.",
    solution:
      "NexoraLab engineered cross-platform iOS & Android Flutter apps connected to a centralized EHR admin suite with WebRTC HD video, automated SMS reminders, and encrypted storage.",
    result:
      "Facilitated over 150,000 verified doctor-patient consultations within 9 months with a 4.9-star user store rating and 45% fewer missed appointments.",
    metrics: ["150k+ Consultations", "4.9 App Store Rating", "45% Fewer No-Shows"],
  },
];

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="case-studies" className="relative overflow-hidden bg-[#05060A] py-20 sm:py-28 border-y border-white/[0.06]">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
            <span>Selected Client Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
            Software shipped.{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
              Business outcomes proven.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
            How NexoraLab partners with product leaders to ship scalable SaaS applications, mobile apps, and reliable cloud platforms.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="mt-10 flex flex-wrap gap-2.5 border-b border-white/[0.06] pb-4">
          {caseStudies.map((cs, idx) => (
            <button
              key={cs.id}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === idx
                  ? "bg-white text-[#07080D]"
                  : "bg-[#0D1017] text-slate-400 hover:text-white hover:bg-[#131722] border border-white/[0.08]"
              }`}
            >
              {cs.tabTitle}
            </button>
          ))}
        </div>

        {/* Active Tab Panel */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-white/[0.09] bg-[#0D1017] p-6 sm:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              {/* Left Details */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-lg bg-white/[0.04] border border-white/[0.08] px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#38BDF8] mb-4">
                    {caseStudies[activeTab].tag}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug font-['Outfit']">
                    {caseStudies[activeTab].title}
                  </h3>

                  <div className="mt-6 space-y-4 text-xs sm:text-sm">
                    <div>
                      <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider block mb-1">
                        Client Challenge
                      </span>
                      <p className="text-slate-300 leading-relaxed">
                        {caseStudies[activeTab].challenge}
                      </p>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] text-[#38BDF8] uppercase tracking-wider block mb-1">
                        Engineering Solution
                      </span>
                      <p className="text-slate-300 leading-relaxed">
                        {caseStudies[activeTab].solution}
                      </p>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] text-emerald-400 uppercase tracking-wider block mb-1">
                        Delivered Impact
                      </span>
                      <p className="text-emerald-300/90 font-medium leading-relaxed">
                        {caseStudies[activeTab].result}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metrics Badges & CTA */}
                <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {caseStudies[activeTab].metrics.map((m, i) => (
                      <span
                        key={i}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-mono text-slate-200"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#38BDF8] hover:text-white transition-colors"
                  >
                    <span>Read Full Case Study</span>
                    <HiArrowRight />
                  </Link>
                </div>
              </div>

              {/* Right Delivery Snapshot */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="relative w-full h-full min-h-[290px] rounded-xl border border-white/[0.08] bg-[#07080D] p-6 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="text-[#38BDF8]">Shipped Production Build</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Live in Prod
                    </span>
                  </div>

                  <div className="my-auto py-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] border border-white/[0.1] text-[#38BDF8] mb-4">
                      <HiCheckBadge className="text-2xl" />
                    </div>
                    <div className="text-xl font-bold text-white font-['Outfit']">
                      {caseStudies[activeTab].tabTitle.substring(3)}
                    </div>
                    <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto leading-relaxed">
                      Built with type-safe APIs, scalable database indexing, automated QA suites, and full documentation handover.
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-3 border-t border-white/[0.06]">
                    <span className="inline-flex items-center gap-1.5">
                      <HiBolt className="text-[#38BDF8]" />
                      Dedicated Sprint Pod
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <HiShieldCheck className="text-emerald-400" />
                      100% IP Handover
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#0D1017] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition hover:border-white/[0.25] hover:bg-[#131722]"
          >
            <span>Explore All Client Projects</span>
            <HiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
