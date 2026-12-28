import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import {
  ecommerceMarketplaceImg,
  telehealthImg,
  logisticsDeliveryImg,
  aiSolutionsImg,
} from "@/assets/images";

interface CaseStudy {
  id: string;
  category: "SaaS" | "Mobile" | "AI" | "Commerce";
  title: string;
  client: string;
  year: string;
  summary: string;
  metric: string;
  metricLabel: string;
  image: string;
  tags: string[];
  featured?: boolean;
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
    featured: true,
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
    featured: true,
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

const filters = ["All", "Commerce", "AI", "Mobile", "SaaS"] as const;

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");

  const visible =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="relative bg-white py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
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

          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  activeFilter === f
                    ? "bg-[#0A0F1F] text-white"
                    : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0A0F1F] hover:text-[#0A0F1F]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visible.map((item) => (
            <Link
              key={item.id}
              to="/portfolio"
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-200 hover:border-[#CBD5E1] hover:shadow-[0_24px_48px_-20px_rgba(10,15,31,0.16)]"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#0A0F1F]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-[#0A0F1F] group-hover:border-[#0052FF] group-hover:bg-[#0052FF] group-hover:text-white transition-colors">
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
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/portfolio" className="nx-btn-dark px-7 py-3.5">
            <span>View Full Case Studies</span>
            <HiArrowUpRight className="text-sm" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
