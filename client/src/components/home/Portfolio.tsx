import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";
import { useSiteContent } from "@/context/ContentContext";
import {
  ecommerceMarketplaceImg,
  telehealthImg,
  logisticsDeliveryImg,
  aiSolutionsImg,
  enterpriseErpImg,
} from "@/assets/images";

interface CaseStudy {
  id: string;
  category: "SaaS" | "Mobile" | "AI" | "Commerce" | "Ads";
  title: string;
  client: string;
  year: string;
  summary: string;
  metric: string;
  metricLabel: string;
  image: string;
  tags: string[];
}

const projects: CaseStudy[] = [
  {
    id: "marketloop",
    category: "Commerce",
    title: "Multi-Vendor Commerce & Settlement Engine",
    client: "MarketLoop Retail",
    year: "2026",
    summary:
      "Re-architected a slow legacy store into a multi-vendor marketplace with instant catalog search, split merchant payouts, and real-time order tracking.",
    metric: "3.4×",
    metricLabel: "Faster checkout load time",
    image: ecommerceMarketplaceImg,
    tags: ["Next.js", "Node.js", "PostgreSQL", "Razorpay"],
  },
  {
    id: "apex-ads",
    category: "Ads",
    title: "Google & Meta Ads Lead-Gen Funnel",
    client: "Apex Coaching & Academy",
    year: "2026",
    summary:
      "Built high-converting admission landing pages, Meta Lead Ads, Google Search campaigns, and WhatsApp follow-up tracking to lower cost per lead.",
    metric: "4.2× ROAS",
    metricLabel: "380+ qualified leads / mo",
    image: enterpriseErpImg,
    tags: ["Google Ads", "Meta Ads", "Pixel / GA4", "Local SEO"],
  },
  {
    id: "nexora-ats",
    category: "AI",
    title: "AI Talent Intelligence & Resume Parser",
    client: "NexoraLab Flagship",
    year: "2026",
    summary:
      "An automated hiring toolkit that scores resumes against job descriptions, identifies skill gaps, and runs interactive mock interviews.",
    metric: "50K+",
    metricLabel: "Resumes analyzed",
    image: aiSolutionsImg,
    tags: ["React 19", "Gemini AI", "TypeScript", "REST API"],
  },
  {
    id: "carebridge",
    category: "Mobile",
    title: "Telehealth Video Clinic & e-Prescription App",
    client: "CareBridge Health",
    year: "2025",
    summary:
      "Encrypted video consultations, digital patient histories, slot booking, and instant PDF prescriptions built for regional clinic networks.",
    metric: "99.9%",
    metricLabel: "Call reliability rate",
    image: telehealthImg,
    tags: ["Flutter", "WebRTC", "AWS", "HIPAA"],
  },
  {
    id: "swiftfleet",
    category: "SaaS",
    title: "Hyperlocal Dispatch & Fleet Tracking Console",
    client: "SwiftFleet Logistics",
    year: "2025",
    summary:
      "Live courier dispatch dashboard, route batching, proof-of-delivery capture, and automated SLA alerts for intra-city operations.",
    metric: "42%",
    metricLabel: "Lower dispatch delay",
    image: logisticsDeliveryImg,
    tags: ["React", "Node.js", "Redis", "Maps API"],
  },
];

const filters = ["All", "Ads", "Commerce", "AI", "Mobile", "SaaS"] as const;

const Portfolio: React.FC = () => {
  const { portfolio: cmsPortfolio } = useSiteContent();
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");

  const mergedProjects = React.useMemo<CaseStudy[]>(() => {
    const valid = (cmsPortfolio || []).filter((p) => p.isActive !== false && p.title);
    if (valid.length === 0) return projects;
    return valid.map((p, idx) => {
      const rawCat = String(p.category || "SaaS");
      const matchedCat: CaseStudy["category"] = /ad|market|seo/i.test(rawCat)
        ? "Ads"
        : /mobile|app|flutter/i.test(rawCat)
        ? "Mobile"
        : /ai|ml|data/i.test(rawCat)
        ? "AI"
        : /comm|shop|retail/i.test(rawCat)
        ? "Commerce"
        : "SaaS";
      return {
        id: String(p._id || p.id || `port_${idx}`),
        category: matchedCat,
        title: p.title || "Case Study",
        client: p.client || p.subtitle || "Client Partner",
        year: p.createdAt ? String(new Date(p.createdAt).getFullYear()) : "2026",
        summary: p.description || "",
        metric: p.metric || p.badge || "Live",
        metricLabel: p.metricLabel || "Production shipped",
        image: p.imageUrl || p.image || projects[idx % projects.length].image,
        tags: Array.isArray(p.techStack) && p.techStack.length > 0 ? p.techStack : Array.isArray(p.tags) && p.tags.length > 0 ? p.tags : [rawCat],
      };
    });
  }, [cmsPortfolio]);

  const visible =
    activeFilter === "All"
      ? mergedProjects
      : mergedProjects.filter((p) => p.category === activeFilter);

  return (
    <section className="relative bg-white py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-4">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
                04 / Selected Work
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.08] font-['Space_Grotesk']">
                Products shipped with measurable business impact.
              </h2>
            </div>

            {/* Animated layoutId filter pills */}
            <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] p-1">
              {filters.map((f) => {
                const isActive = activeFilter === f;
                return (
                  <button
                    key={f}
                    onClick={() => setActiveFilter(f)}
                    className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0A0F1F]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolio-filter-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#0A0F1F]"
                      />
                    )}
                    <span className="relative z-10">{f}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="h-full rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-300 hover:border-[#0052FF]/35 hover:shadow-[0_24px_52px_-22px_rgba(0,82,255,0.2)]">
                  <Link to="/portfolio" className="group flex h-full flex-col">
                    <div className="relative h-64 sm:h-72 overflow-hidden bg-[#0A0F1F]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="rounded-md bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[10.5px] font-mono font-semibold uppercase tracking-[0.08em] text-[#0A0F1F]">
                          {item.category}
                        </span>
                        <span className="rounded-md bg-[#070B18]/80 backdrop-blur-sm px-2.5 py-1 text-[10.5px] font-mono text-white">
                          {item.year}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs font-mono text-[#64748B]">
                              {item.client}
                            </p>
                            <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#0A0F1F] tracking-[-0.025em] font-['Space_Grotesk'] group-hover:text-[#0052FF] transition-colors">
                              {item.title}
                            </h3>
                          </div>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-[#0A0F1F] group-hover:border-[#0052FF] group-hover:bg-[#0052FF] group-hover:text-white group-hover:rotate-45 transition-all duration-300">
                            <HiArrowUpRight className="text-sm" />
                          </span>
                        </div>

                        <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[#EEF2F6] flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-md bg-[#F6F8FC] border border-[#E2E8F0] px-2 py-0.5 text-[10.5px] font-mono text-[#334155]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="text-right">
                          <span className="text-xl font-bold text-[#0052FF] font-['Space_Grotesk']">
                            {item.metric}
                          </span>
                          <span className="block text-[10.5px] text-[#64748B]">
                            {item.metricLabel}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <Link to="/portfolio" className="nx-btn-dark px-7 py-3.5">
            <span>View Full Case Studies</span>
            <HiArrowUpRight className="text-sm" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default Portfolio;
