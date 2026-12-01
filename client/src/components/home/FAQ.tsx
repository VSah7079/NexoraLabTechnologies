import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiChevronDown,
  HiMagnifyingGlass,
  HiSparkles,
  HiChatBubbleLeftRight,
  HiArrowRight,
  HiCheckCircle,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { useModal } from "@/context/ModalContext";

interface FAQItem {
  q: string;
  a: string;
  category: "all" | "software" | "ai" | "teams" | "security";
  tags: string[];
}

const faqData: FAQItem[] = [
  {
    category: "software",
    tags: ["Full-Stack", "Web Development", "Mobile Apps"],
    q: "What core custom software engineering services does NexoraLab provide?",
    a: "NexoraLab Technologies delivers full-lifecycle custom web and SaaS platforms (React 19, Next.js, Node.js, Python), high-performance mobile apps (Flutter, React Native, iOS, Android), enterprise ERP/CRM portals, scalable microservices architectures, and 24/7 cloud infrastructure management on AWS and Azure.",
  },
  {
    category: "ai",
    tags: ["AI Intelligence", "ATS Scoring", "Resume Parser"],
    q: "How does NexoraLab's proprietary AI Talent Intelligence & ATS suite work?",
    a: "Our AI suite utilizes advanced optical character recognition (OCR), semantic vector embeddings (Pinecone/pgvector), and Google Gemini LLMs to parse unstructured resumes, benchmark candidate skill gaps, predict market-accurate salaries, conduct automated mock interviews, and score candidates in under 15 milliseconds with 99.4% accuracy.",
  },
  {
    category: "security",
    tags: ["IP Rights", "NDA", "Source Code"],
    q: "Who retains intellectual property (IP) rights and source code ownership?",
    a: "You retain 100% full intellectual property ownership, Git repository access, architecture documentation, and deployment configurations upon milestone completion. We execute bilateral non-disclosure agreements (NDA) and strict confidentiality terms before starting any project.",
  },
  {
    category: "teams",
    tags: ["Dedicated Developers", "Staff Augmentation", "Agile Pods"],
    q: "Can NexoraLab augment our existing internal software engineering team?",
    a: "Yes. We provide pre-vetted senior full-stack, AI/ML, mobile, and DevOps engineering pods that integrate directly into your sprint cycles, daily standups, and communication channels (Slack, Jira, GitHub) within 48 to 72 hours.",
  },
  {
    category: "software",
    tags: ["Timeline", "Cost Estimate", "Fixed Scope"],
    q: "How do you estimate project timelines, budgets, and milestones?",
    a: "We evaluate your functional specifications, target user load, UI/UX complexity, and third-party API dependencies. Within 24 hours of your initial discovery call, our solutions architects deliver a detailed, fixed-scope milestone roadmap and transparent budget breakdown.",
  },
  {
    category: "teams",
    tags: ["Communication", "Project Updates", "Agile Pods"],
    q: "How does your engineering team collaborate and keep clients updated?",
    a: "We provide regular sprint updates, dedicated communication channels (Email: nexoralabtechnologies@gmail.com, WhatsApp, Slack), and live staging demonstrations directly from our engineering center in Siwan, Bihar, India.",
  },
  {
    category: "security",
    tags: ["SLA", "Maintenance", "Cloud Monitoring"],
    q: "What post-launch SLA, maintenance, and cloud monitoring support do you offer?",
    a: "We provide comprehensive 24/7 cloud telemetry, automated database query optimization, security vulnerability patching, critical bug fixes, and continuous feature evolution backed by a 99.99% uptime guarantee and under-15-minute emergency response SLA.",
  },
  {
    category: "ai",
    tags: ["Custom AI", "Fine-Tuning", "Vector DB"],
    q: "Can you train or integrate custom AI models for our proprietary business data?",
    a: "Yes. We build end-to-end Retrieval-Augmented Generation (RAG) pipelines, fine-tuned domain LLMs, semantic vector search engines, and multi-modal computer vision models that securely operate on your private enterprise data with strict zero-retention data policies.",
  },
];

const categories = [
  { id: "all", label: "All Questions" },
  { id: "software", label: "Custom Software & Web" },
  { id: "ai", label: "AI Suite & ATS Engine" },
  { id: "teams", label: "Dedicated Developer Pods" },
  { id: "security", label: "Security, IP & SLA" },
];

const FAQ: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndexes, setOpenIndexes] = useState<number[]>([0]);
  const { openQuoteModal } = useModal();

  const toggleAccordion = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const expandAll = () => {
    setOpenIndexes(filteredFaqs.map((_, i) => i));
  };

  const collapseAll = () => {
    setOpenIndexes([]);
  };

  const filteredFaqs = faqData.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="relative overflow-hidden bg-transparent py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
              Answers to common{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                technical questions
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
              Clarity on custom software engineering, AI integration, delivery timelines, IP ownership, and dedicated engineering pods.
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="relative">
              <HiMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-base pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions..."
                className="w-full rounded-xl border border-white/[0.1] bg-[#0a0f1d]/90 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#00D2FF]/60 focus:outline-none backdrop-blur-xl"
              />
            </div>
          </div>
        </div>

        {/* Category Tabs & Expand/Collapse All */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-white text-[#050814]"
                    : "border border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/[0.18] hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
            <button
              onClick={expandAll}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Expand All
            </button>
            <span>/</span>
            <button
              onClick={collapseAll}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="mt-6 grid grid-cols-1 gap-3">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-14 rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/70">
              <p className="text-base text-slate-300 font-semibold">No questions matched your search.</p>
              <p className="text-xs text-slate-500 mt-1">Try another keyword or reach out directly to our engineering team.</p>
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndexes.includes(idx);
              return (
                <div
                  key={idx}
                  className={`group rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? "border-[#00D2FF]/40 bg-[#0d1527]"
                      : "border-white/[0.08] bg-[#0a0f1d]/80 hover:border-white/[0.16] hover:bg-[#0c1324]"
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="flex w-full items-center justify-between p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-4 pr-4">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold font-mono transition-colors ${
                          isOpen
                            ? "bg-white text-[#050814]"
                            : "bg-white/[0.04] border border-white/[0.08] text-slate-400 group-hover:text-white"
                        }`}
                      >
                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                      </span>
                      <div>
                        <h3
                          className={`text-sm sm:text-base font-semibold leading-snug transition-colors ${
                            isOpen ? "text-white" : "text-slate-200 group-hover:text-white"
                          }`}
                        >
                          {faq.q}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5 mt-2">
                          {faq.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="rounded-md bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 text-[10px] font-mono text-slate-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                        isOpen
                          ? "border-[#00D2FF]/40 bg-[#00D2FF]/10 text-[#00D2FF] rotate-180"
                          : "border-white/[0.08] bg-white/[0.03] text-slate-400 group-hover:text-white"
                      }`}
                    >
                      <HiChevronDown className="text-sm" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-3 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/[0.06] font-normal">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-12 rounded-2xl border border-white/[0.09] bg-[#0a0f1d]/90 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-[#00D2FF] border border-white/[0.08]">
              <HiChatBubbleLeftRight className="text-2xl" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-semibold text-white font-['Outfit']">
                Have a specific architecture or scaling question?
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5 font-normal">
                Our solutions architects are available for direct 1-on-1 consultations.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto justify-end">
            <a
              href="https://wa.me/917079884369?text=Hi%20NexoraLab%20Technologies%2C%20I%20have%20a%20technical%20question%20regarding%20my%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] px-4 py-2.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/[0.15]"
            >
              <FaWhatsapp className="text-sm" />
              <span>Ask on WhatsApp</span>
            </a>

            <button
              onClick={openQuoteModal}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,102,255,0.45)] transition hover:brightness-110 active:scale-[0.98] cursor-pointer"
            >
              <span>Request Consultation</span>
              <HiArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;