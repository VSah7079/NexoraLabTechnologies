import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiPlus } from "react-icons/hi2";
import { Reveal } from "@/components/common/MotionPrimitives";
import { contentService } from "@/services/content.service";

const defaultFaqs = [
  {
    q: "How quickly can you start a new project?",
    a: "For most engagements we kick off discovery within 3–5 business days after signing the NDA and scope outline. Your first clickable designs or staging build typically arrive by week two.",
  },
  {
    q: "How do you price software projects?",
    a: "We offer two clear models: fixed-scope milestones for well-defined MVPs and websites, or dedicated monthly engineering pods when you want ongoing product development with flexible priorities.",
  },
  {
    q: "Do we own 100% of the source code and IP?",
    a: "Yes. Everything we design and build — Git repositories, Figma files, cloud scripts, and documentation — belongs entirely to you from day one.",
  },
  {
    q: "Can you redesign and upgrade our existing codebase?",
    a: "Absolutely. We regularly modernize slow or outdated React, Node, PHP, or legacy web apps — keeping your backend and business data intact while refreshing the UI, speed, and structure.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Every project includes a post-launch stabilization window. After that, you can keep a lightweight monthly maintenance retainer for updates, monitoring, and new features.",
  },
];

interface CmsFaqItem {
  title?: string;
  question?: string;
  description?: string;
  answer?: string;
  isActive?: boolean;
}

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const [faqs, setFaqs] = useState(defaultFaqs);

  useEffect(() => {
    let active = true;
    contentService.getContent("faqs").then((items: CmsFaqItem[]) => {
      if (!active || !items.length) return;
      const mapped = items
        .filter((item) => item.isActive !== false && (item.title || item.question) && (item.description || item.answer))
        .slice(0, 6)
        .map((item) => ({
          q: item.question || item.title || "",
          a: item.answer || item.description || "",
        }));
      if (mapped.length >= 3) setFaqs(mapped);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="relative bg-[#F6F8FC] py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <Reveal className="lg:col-span-4 space-y-4">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
              09 / FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.1] font-['Space_Grotesk']">
              Straight answers before we start.
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">
              Have a specific technical or budget question? Reach us directly on
              WhatsApp or book a quick 20-minute call with our engineering lead.
            </p>
          </Reveal>

          <div className="lg:col-span-8 divide-y divide-[#DCE3EE] border-t border-b border-[#DCE3EE]">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.q} delay={idx * 0.04} y={12}>
                  <div>
                    <button
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={`text-base sm:text-lg font-bold tracking-[-0.02em] font-['Space_Grotesk'] transition-colors ${
                          isOpen
                            ? "text-[#0052FF]"
                            : "text-[#0A0F1F] group-hover:text-[#0052FF]"
                        }`}
                      >
                        {item.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-[#0052FF] bg-[#0052FF] text-white"
                            : "border-[#CBD5E1] bg-white text-[#0A0F1F]"
                        }`}
                      >
                        <HiPlus className="text-xs" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-10 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
