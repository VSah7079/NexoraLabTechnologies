import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight, HiSparkles, HiShieldCheck, HiBolt } from "react-icons/hi2";

const caseStudies = [
  {
    id: "01",
    tabTitle: "01 AI Talent Intelligence",
    tag: "AI Systems • Python & Vector DB",
    title: "Autonomous ATS resume screening & neural candidate ranking engine",
    challenge:
      "A global recruitment firm was overwhelmed by 40,000+ monthly resumes. Recruiters spent 8+ minutes manually evaluating each candidate, causing screening bottlenecks and drop-offs.",
    solution:
      "NexoraLab engineered an autonomous ATS scoring pipeline using semantic OCR parsing, vector embeddings (Pinecone/pgvector), and fine-tuned LLMs to score candidates in under 15ms.",
    result:
      "Turnaround time dropped by 85%, recruiter placement throughput rose 4.8x, and screening accuracy benchmarked at 99.4% against senior technical evaluators.",
    metrics: ["15ms Parse Latency", "+85% Faster Screening", "99.4% Accuracy SLA"],
  },
  {
    id: "02",
    tabTitle: "02 Synapse Cloud Mesh",
    tag: "Enterprise Cloud • AWS EKS & K8s",
    title: "High-throughput cloud architecture with real-time microservices telemetry",
    challenge:
      "A legacy monolithic web application crashed during peak enterprise traffic surges, causing 504 gateway timeouts, high hosting costs, and unmonitored silent failures.",
    solution:
      "Decomposed the monolithic backend into 18 resilient, auto-scaling Kubernetes microservices on AWS EKS with Redis caching, Kafka event streaming, and blue/green CI/CD pipelines.",
    result:
      "Achieved 99.99% continuous production uptime across 12 months, reduced monthly cloud spend by 64%, and sustained sub-12ms median global API latency.",
    metrics: ["99.99% Uptime SLA", "-64% Cloud Spend", "Sub-12ms Latency"],
  },
  {
    id: "03",
    tabTitle: "03 Telehealth Suite",
    tag: "Healthcare & Mobile • Flutter & Node.js",
    title: "Encrypted doctor consultations, EHR records & instant booking mobile app",
    challenge:
      "Hospital patients and doctors had to switch between disconnected systems for appointment scheduling, medical report access, prescription generation, and virtual follow-ups.",
    solution:
      "NexoraLab built a cross-platform Flutter application backed by Node.js, WebRTC, and HIPAA-compliant database encryption for video calls and instant scheduling.",
    result:
      "Unified routine medical visits into one mobile journey, facilitating over 150,000 verified telehealth consultations with a 4.9-star average app store rating.",
    metrics: ["150k+ Consultations", "4.9 App Rating", "Zero-Wait Scheduling"],
  },
];

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="case-studies" className="relative overflow-hidden bg-[#040711]/75 py-20 sm:py-28 border-y border-white/[0.06]">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
            <span>Production Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
            Real projects.{" "}
            <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
              Measurable impact.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
            How NexoraLab Technologies engineers scalable digital products and AI automation systems that solve critical business bottlenecks.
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
                  ? "bg-white text-[#050814]"
                  : "bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.06] border border-white/[0.08]"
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
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-white/[0.09] bg-[#0a0f1d]/90 p-6 sm:p-10 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              {/* Left Details */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-lg bg-white/[0.04] border border-white/[0.08] px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#00D2FF] mb-4">
                    {caseStudies[activeTab].tag}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug font-['Outfit']">
                    {caseStudies[activeTab].title}
                  </h3>

                  <div className="mt-6 space-y-4 text-xs sm:text-sm">
                    <div>
                      <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider block mb-1">
                        Challenge
                      </span>
                      <p className="text-slate-300 leading-relaxed">
                        {caseStudies[activeTab].challenge}
                      </p>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] text-[#00D2FF] uppercase tracking-wider block mb-1">
                        Engineering Solution
                      </span>
                      <p className="text-slate-300 leading-relaxed">
                        {caseStudies[activeTab].solution}
                      </p>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] text-emerald-400 uppercase tracking-wider block mb-1">
                        Business Outcome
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
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#00D2FF] hover:text-white transition-colors"
                  >
                    <span>View Case Study</span>
                    <HiArrowRight />
                  </Link>
                </div>
              </div>

              {/* Right Graphical Visual Showcase */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="relative w-full h-full min-h-[300px] rounded-xl border border-white/[0.08] bg-gradient-to-b from-[#0d162c] to-[#060a14] p-6 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="text-[#00D2FF]">Verified Architecture</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Production
                    </span>
                  </div>

                  <div className="my-auto py-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] border border-white/[0.1] text-[#00D2FF] mb-4">
                      <HiSparkles className="text-2xl" />
                    </div>
                    <div className="text-xl font-bold text-white font-['Outfit']">
                      {caseStudies[activeTab].tabTitle.substring(3)}
                    </div>
                    <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto leading-relaxed">
                      Engineered with modular microservices, resilient databases, and automated CI/CD.
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-3 border-t border-white/[0.06]">
                    <span className="inline-flex items-center gap-1.5">
                      <HiBolt className="text-[#00D2FF]" />
                      Enterprise Grade
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <HiShieldCheck className="text-emerald-400" />
                      ISO Quality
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
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition hover:border-white/[0.2] hover:bg-white/[0.07]"
          >
            <span>Explore All Projects &amp; Architecture</span>
            <HiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
