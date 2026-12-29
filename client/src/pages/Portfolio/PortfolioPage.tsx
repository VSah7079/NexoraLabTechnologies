import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiArrowRight, HiArrowUpRight, HiXMark, HiCheckCircle } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import { SpotlightCard } from "@/components/common/MotionPrimitives";
import {
  ecommerceMarketplaceImg,
  telehealthImg,
  logisticsDeliveryImg,
  aiSolutionsImg,
  edtechLmsImg,
  mobileFintechImg,
  enterpriseErpImg,
} from "@/assets/images";

interface ProjectItem {
  id: string;
  category: "SaaS" | "AI" | "Mobile" | "Commerce" | "Ads";
  client: string;
  year: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  impact: string;
  stack: string[];
  image: string;
}

const items: ProjectItem[] = [
  {
    id: "apex-ads",
    category: "Ads",
    client: "Apex Coaching & Academy",
    year: "2026",
    title: "Google & Meta Ads Admission Funnel",
    summary:
      "Full-funnel performance marketing setup with custom landing pages, Meta Lead Ads, Google Search ads, and automated WhatsApp follow-ups.",
    challenge:
      "Ad spend was going to generic boosted posts with weak targeting and zero conversion tracking, resulting in high cost per inquiry.",
    solution:
      "Launched intent-targeted Google Search + Instagram Reels lead campaigns paired with Meta Pixel/CAPI, a fast mobile landing page, and weekly creative testing.",
    results: [
      "4.2× return on ad spend (ROAS)",
      "380+ qualified monthly leads",
      "52% lower cost per lead (CPL)",
    ],
    impact: "4.2× ROAS",
    stack: ["Google Ads", "Meta Ads", "GA4", "Local SEO"],
    image: enterpriseErpImg,
  },
  {
    id: "marketloop",
    category: "Commerce",
    client: "MarketLoop Retail",
    year: "2026",
    title: "Multi-Vendor Commerce & Payout Engine",
    summary:
      "Replaced a sluggish storefront with a fast multi-vendor marketplace featuring instant filtering, automated split merchant payouts, and real-time order updates.",
    challenge:
      "Legacy single-vendor architecture suffered 5+ second page loads and manual merchant reconciliation taking two full days every week.",
    solution:
      "Rebuilt the storefront with server-rendered product routes, Redis-backed filtering, webhook-driven split payouts via Razorpay, and a clean seller console.",
    results: [
      "3.4× faster checkout and catalog loads",
      "Automated payouts across 120+ sellers",
      "Zero manual spreadsheet reconciliation",
    ],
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
    challenge:
      "Hiring managers spent hours screening unformatted resumes while candidates lacked actionable feedback to improve job readiness.",
    solution:
      "Engineered a structured JSON pipeline over Gemini models with multi-model fallback, instant compatibility scoring, and interactive interview rubrics.",
    results: [
      "50K+ resumes parsed & benchmarked",
      "Sub-second UI feedback & live scoring",
      "8 integrated career & hiring tools",
    ],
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
    challenge:
      "Patients across smaller towns faced long travel waits while doctors juggled WhatsApp links and paper notes for follow-ups.",
    solution:
      "Shipped a unified Flutter mobile app with token queues, reliable video calls tuned for mobile networks, and instant branded e-prescriptions.",
    results: [
      "99.9% video consultation reliability",
      "45% reduction in missed follow-up visits",
      "Instant PDF prescriptions on WhatsApp/Email",
    ],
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
    challenge:
      "Dispatchers tracked orders across phone calls and spreadsheets, causing costly delivery delays during peak hours.",
    solution:
      "Created a real-time dispatch hub with live rider pins, automated batch grouping, instant SLA escalations, and mobile proof-of-delivery photos.",
    results: [
      "42% lower peak dispatch delay",
      "Real-time visibility across active routes",
      "Automated daily SLA & payout summaries",
    ],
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
    challenge:
      "Instructors relied on stitched-together Drive folders, Google Forms, and Zoom links — hurting learner completion rates.",
    solution:
      "Built a single cohort platform with gated modules, automatic progress tracking, live quiz scoring, and shareable digital certificates.",
    results: [
      "18K+ active enrolled learners",
      "2.1× higher course completion rate",
      "Zero manual certificate generation",
    ],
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
    challenge:
      "Small merchants lacked real-time clarity into pending settlements and overdue customer invoices.",
    solution:
      "Designed a crisp mobile wallet with instant payout timelines, one-tap WhatsApp reminders, and clean downloadable monthly statements.",
    results: [
      "4.8★ average merchant rating",
      "30% faster invoice collection",
      "Biometric-secured mobile access",
    ],
    impact: "4.8★ user rating",
    stack: ["React Native", "Node.js", "MongoDB", "Stripe"],
    image: mobileFintechImg,
  },
];

const categories = ["All", "Ads", "SaaS", "AI", "Mobile", "Commerce"] as const;

const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const { openQuoteModal } = useModal();

  const visible =
    filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Software Projects & Case Studies — Web, App, AI & Ads | NexoraLab Technologies"
        description="Explore real custom software projects, SaaS dashboards, mobile apps, e-commerce platforms, AI systems & high-ROAS ad funnels built by NexoraLab Technologies — Bihar's No. 1 software agency."
        keywords={[
          "software development portfolio Bihar",
          "web app case studies India",
          "mobile app projects Bihar",
          "SaaS project examples",
          "AI automation projects India",
          "ecommerce website portfolio",
          "digital marketing ROAS case study",
          "NexoraLab Technologies projects",
        ]}
        schema={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://nexoralabtechnologies.com/" },
            { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://nexoralabtechnologies.com/portfolio" },
          ],
        }}
      />

      <section className="pb-12 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
                Selected Work
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.08] sm:leading-[1.05] font-['Space_Grotesk']">
                Digital products engineered for{" "}
                <span className="nx-shimmer-text">real outcomes.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
                Click any project to explore the challenge, solution, stack, and
                measured impact.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] p-1">
              {categories.map((cat) => {
                const isActive = filter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`relative rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive ? "text-white" : "text-[#475569] hover:text-[#0A0F1F]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolio-page-filter"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#0A0F1F]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FC] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <motion.div
          layout
          className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <SpotlightCard className="nx-card h-full overflow-hidden">
                  <button
                    onClick={() => setSelected(p)}
                    className="group flex h-full w-full flex-col text-left cursor-pointer"
                  >
                    <div className="relative h-64 overflow-hidden bg-[#0A0F1F]">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs font-mono text-[#64748B]">{p.client}</p>
                            <h2 className="mt-1 text-2xl font-bold text-[#0A0F1F] tracking-[-0.025em] font-['Space_Grotesk'] group-hover:text-[#0052FF] transition-colors">
                              {p.title}
                            </h2>
                          </div>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-[#0A0F1F] group-hover:border-[#0052FF] group-hover:bg-[#0052FF] group-hover:text-white group-hover:rotate-45 transition-all">
                            <HiArrowUpRight className="text-sm" />
                          </span>
                        </div>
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
                  </button>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Want a build like one of these?
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#475569]">
              Share your idea and we&apos;ll outline timeline, architecture, and budget.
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

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-[#0A0F1F]/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl my-auto"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 border border-[#E2E8F0] text-[#0A0F1F] cursor-pointer hover:bg-[#F1F5F9]"
              >
                <HiXMark className="text-lg" />
              </button>

              <div className="relative h-60 sm:h-72 overflow-hidden bg-[#0A0F1F]">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B18]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#38C9FF]">
                    {selected.category} • {selected.client} • {selected.year}
                  </span>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-bold font-['Space_Grotesk']">
                    {selected.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-[#64748B] mb-2">
                      The Challenge
                    </h3>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {selected.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-[#64748B] mb-2">
                      Our Solution
                    </h3>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {selected.solution}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6F8FC] p-5">
                  <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-[#0052FF] mb-3">
                    Measured Outcomes
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selected.results.map((r) => (
                      <div key={r} className="flex items-start gap-2 text-xs font-semibold text-[#0A0F1F]">
                        <HiCheckCircle className="text-[#0052FF] text-base shrink-0" />
                        <span>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#EEF2F6]">
                  <div className="flex flex-wrap gap-1.5">
                    {selected.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-mono text-[#334155]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      setSelected(null);
                      openQuoteModal();
                    }}
                    className="nx-btn-primary py-2.5 px-5 text-xs"
                  >
                    <span>Build Something Similar</span>
                    <HiArrowRight className="text-xs" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PortfolioPage;
