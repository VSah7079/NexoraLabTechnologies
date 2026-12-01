import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiChevronDown,
  HiMagnifyingGlass,
  HiChatBubbleLeftRight,
  HiArrowRight,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { useModal } from "@/context/ModalContext";

interface FAQItem {
  q: string;
  a: string;
  category: "all" | "software" | "pricing" | "teams" | "security";
  tags: string[];
}

const faqData: FAQItem[] = [
  {
    category: "software",
    tags: ["Web Apps", "Mobile Apps", "SaaS"],
    q: "What custom software development services does NexoraLab provide?",
    a: "NexoraLab Technologies builds full-cycle web and SaaS applications (React, Next.js, Node.js, Python), native and cross-platform mobile apps (iOS, Android, Flutter, React Native), custom enterprise ERP/CRM systems, UI/UX design systems, automated QA testing, and cloud DevOps infrastructure on AWS and Azure.",
  },
  {
    category: "pricing",
    tags: ["Pricing", "MVP Timeline", "Fixed Scope"],
    q: "How much does custom software or mobile app development cost and take?",
    a: "A production-ready startup MVP typically launches in 4 to 8 weeks on a fixed-scope milestone plan. Larger enterprise portals or multi-platform apps run 8 to 14 weeks. Within 24 hours of a discovery call, we provide an exact SRS breakdown, timeline, and fixed cost or monthly pod rate with zero hidden fees.",
  },
  {
    category: "pricing",
    tags: ["Engagement Models", "Fixed Price", "Dedicated Pod"],
    q: "Should I choose Fixed-Price delivery or a Dedicated Development Team?",
    a: "Choose Fixed-Price delivery when your scope, features, and timeline are clearly defined (such as an MVP or redesign). Choose a Dedicated Team or Monthly Retainer when your roadmap continuously evolves after launch or you need fast iteration alongside internal product managers.",
  },
  {
    category: "security",
    tags: ["IP Ownership", "NDA", "Source Code"],
    q: "Do we get 100% ownership of the source code and intellectual property?",
    a: "Yes—100%. You receive complete repository access, commit history, design Figma files, documentation, and full commercial IP rights. We also execute a strict bilateral Non-Disclosure Agreement (NDA) before your first architecture session.",
  },
  {
    category: "teams",
    tags: ["Staff Augmentation", "Developers", "48-Hr Ramp"],
    q: "Can NexoraLab provide dedicated developers to join our existing internal team?",
    a: "Yes. Through our IT Staff Augmentation service, vetted senior React, Node.js, Python, Flutter, QA, or DevOps engineers join your daily standups, Slack/Teams channels, and Jira workflows within 48 to 72 hours.",
  },
  {
    category: "teams",
    tags: ["Communication", "Sprint Demos", "Tracking"],
    q: "How do you manage communication, sprints, and project transparency?",
    a: "We work in structured 2-week Agile sprints with a dedicated project manager, live staging demos every week, transparent Jira/Linear task tracking, and direct communication on Slack, Email, and WhatsApp.",
  },
  {
    category: "security",
    tags: ["Warranty", "Maintenance", "24/7 SLA"],
    q: "Do you provide post-launch bug warranty, cloud monitoring, and maintenance?",
    a: "Yes. Every custom software launch includes a 30-day complimentary stabilization warranty covering bug fixes and tuning. Post-warranty, clients can choose flexible monthly SLA plans covering server monitoring, security patches, OS updates, and new feature sprints.",
  },
  {
    category: "software",
    tags: ["AI Automation", "Legacy Refactor", "APIs"],
    q: "Can you modernize our legacy software or integrate AI automation cleanly?",
    a: "Yes. We routinely audit sluggish monoliths, migrate legacy databases to scalable cloud architectures without downtime, and build practical REST/GraphQL APIs or LLM workflow automations tailored to your business data.",
  },
];

const categories = [
  { id: "all", label: "All Questions" },
  { id: "software", label: "Software & Apps" },
  { id: "pricing", label: "Pricing & Timelines" },
  { id: "teams", label: "Dedicated Teams" },
  { id: "security", label: "IP, NDA & Support" },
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
    <section id="faq" className="relative overflow-hidden bg-[#05060A] py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
              <span>Client Buying Guide &amp; FAQ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
              Clear answers before{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                you kick off
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
              Everything founders and CTOs ask about timelines, software budgeting, engagement models, source code ownership, and post-launch support.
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
                placeholder="Search agency FAQs..."
                className="w-full rounded-xl border border-white/[0.1] bg-[#0D1017] pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8]/60 focus:outline-none"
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
                    ? "bg-white text-[#07080D]"
                    : "border border-white/[0.08] bg-[#0D1017] text-slate-400 hover:border-white/[0.18] hover:text-white"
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
            <div className="text-center py-14 rounded-2xl border border-white/[0.08] bg-[#0D1017]">
              <p className="text-base text-slate-300 font-semibold">No questions matched your search.</p>
              <p className="text-xs text-slate-500 mt-1">Try another keyword or ask our solutions team directly.</p>
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndexes.includes(idx);
              return (
                <div
                  key={idx}
                  className={`group rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? "border-[#38BDF8]/40 bg-[#111521]"
                      : "border-white/[0.08] bg-[#0D1017] hover:border-white/[0.16]"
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
                            ? "bg-white text-[#07080D]"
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
                          ? "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8] rotate-180"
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
                        <div className="px-5 sm:px-6 pb-5 pt-3 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/[0.06] font-normal text-justify">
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
        <div className="mt-12 rounded-2xl border border-white/[0.09] bg-[#0D1017] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-[#38BDF8] border border-white/[0.08]">
              <HiChatBubbleLeftRight className="text-2xl" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-semibold text-white font-['Outfit']">
                Have questions about your project scope or budget?
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5 font-normal">
                Talk directly with a NexoraLab solutions architect—no sales fluff.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto justify-end">
            <a
              href="https://wa.me/917079884369?text=Hi%20NexoraLab%20Technologies%2C%20I%20have%20a%20question%20about%20building%20a%20software%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] px-4 py-2.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/[0.15]"
            >
              <FaWhatsapp className="text-sm" />
              <span>Chat on WhatsApp</span>
            </a>

            <button
              onClick={openQuoteModal}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-[#07080D] px-5 py-2.5 text-xs font-bold transition hover:bg-slate-200 cursor-pointer"
            >
              <span>Request Free Estimate</span>
              <HiArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
