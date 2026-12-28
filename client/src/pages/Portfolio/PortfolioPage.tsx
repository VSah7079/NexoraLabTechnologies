import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import {
  ecommerceMarketplaceImg,
  telehealthImg,
  logisticsDeliveryImg,
  aiSolutionsImg,
  edtechLmsImg,
  mobileFintechImg,
} from "@/assets/images";

const items = [
  {
    id: "marketloop",
    category: "Commerce",
    client: "MarketLoop Retail",
    year: "2026",
    title: "Multi-Vendor Commerce & Payout Engine",
    summary:
      "Replaced a sluggish storefront with a fast multi-vendor marketplace featuring instant filtering, automated split merchant payouts, and real-time order updates.",
    impact: "3.4× faster checkout",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Razorpay"],
    image: ecommerceMarketplaceImg,
  },
  {
    id: "nexora-ats",
    category: "AI",
    client: "NexoraLab Flagship",
    year: "2026",
    title: "AI Talent Intelligence & Resume Suite",
    summary:
      "End-to-end hiring platform featuring ATS resume scoring, skill-gap roadmaps, AI bullet rewrites, and simulated technical mock interviews.",
    impact: "50K+ resumes parsed",
    stack: ["React 19", "Gemini AI", "TypeScript", "Express"],
    image: aiSolutionsImg,
  },
  {
    id: "carebridge",
    category: "Mobile",
    client: "CareBridge Health",
    year: "2025",
    title: "Telehealth Video Clinic & e-Prescriptions",
    summary:
      "Encrypted WebRTC video consultations, doctor calendar scheduling, patient record timelines, and one-click PDF prescription delivery.",
    impact: "99.9% call uptime",
    stack: ["Flutter", "WebRTC", "AWS", "Node.js"],
    image: telehealthImg,
  },
  {
    id: "swiftfleet",
    category: "SaaS",
    client: "SwiftFleet Logistics",
    year: "2025",
    title: "Hyperlocal Dispatch & Fleet Console",
    summary:
      "Operations dashboard for live rider tracking, batch order dispatching, digital proof-of-delivery, and SLA breach alerts.",
    impact: "42% less dispatch delay",
    stack: ["React", "Node.js", "Redis", "Maps API"],
    image: logisticsDeliveryImg,
  },
  {
    id: "brightpath",
    category: "SaaS",
    client: "BrightPath Academy",
    year: "2025",
    title: "Cohort LMS & Live Assessment Portal",
    summary:
      "Structured video courses, timed assessments, cohort progress analytics, and automated verifiable certificates.",
    impact: "18K+ active learners",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "S3"],
    image: edtechLmsImg,
  },
  {
    id: "payflow",
    category: "Mobile",
    client: "PayFlow Finance",
    year: "2024",
    title: "Merchant Wallet & Settlement App",
    summary:
      "Fast mobile experience for SMEs to track incoming payments, automate invoice reminders, and reconcile daily settlements.",
    impact: "4.8★ user rating",
    stack: ["React Native", "Node.js", "MongoDB", "Stripe"],
    image: mobileFintechImg,
  },
];

const categories = ["All", "SaaS", "AI", "Mobile", "Commerce"] as const;

const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const { openQuoteModal } = useModal();

  const visible =
    filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Selected Work & Case Studies — NexoraLab Technologies"
        description="Browse custom web platforms, mobile apps, SaaS dashboards, and AI systems engineered by NexoraLab Technologies."
      />

      <section className="pb-12 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
                Selected Work
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.05] font-['Space_Grotesk']">
                Digital products engineered for{" "}
                <span className="gradient-text">real outcomes.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
                A curated selection of web platforms, mobile products, and AI
                workflows built with clarity, speed, and lasting architecture.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    filter === cat
                      ? "bg-[#0A0F1F] text-white"
                      : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0A0F1F] hover:text-[#0A0F1F]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FC] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-7">
          {visible.map((p) => (
            <article
              key={p.id}
              className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white flex flex-col transition-all hover:shadow-[0_24px_48px_-20px_rgba(10,15,31,0.16)]"
            >
              <div className="relative h-64 overflow-hidden bg-[#0A0F1F]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded-md bg-white/95 px-2.5 py-1 text-[10.5px] font-mono font-semibold uppercase text-[#0A0F1F]">
                    {p.category}
                  </span>
                  <span className="rounded-md bg-[#070B18]/80 px-2.5 py-1 text-[10.5px] font-mono text-white">
                    {p.year}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-xs font-mono text-[#64748B]">{p.client}</p>
                  <h2 className="mt-1 text-2xl font-bold text-[#0A0F1F] tracking-[-0.025em] font-['Space_Grotesk']">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                    {p.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#EEF2F6] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-[#E2E8F0] bg-[#F6F8FC] px-2 py-0.5 text-[10.5px] font-mono text-[#334155]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#0052FF] font-['Space_Grotesk']">
                    {p.impact}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Want a build like one of these?
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#475569]">
              Share your idea and we&apos;ll outline timeline, architecture, and
              budget.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={openQuoteModal} className="nx-btn-primary">
              <span>Start a Project</span>
              <HiArrowRight className="text-sm" />
            </button>
            <Link to="/contact" className="nx-btn-secondary">
              <span>Contact Studio</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;
