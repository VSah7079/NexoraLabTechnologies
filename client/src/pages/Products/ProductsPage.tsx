import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiArrowRight, HiArrowUpRight, HiCheck } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";
import {
  aiSolutionsImg,
  logisticsDeliveryImg,
  telehealthImg,
  ecommerceMarketplaceImg,
  edtechLmsImg,
  enterpriseErpImg,
} from "@/assets/images";

const catalog = [
  {
    id: "talent-ai",
    category: "AI Suite",
    badge: "Live Product",
    title: "Nexora AI Talent & ATS Engine",
    subtitle: "Semantic resume parsing, scoring & mock interviews",
    desc: "Ready-to-deploy hiring suite with PDF/DOCX parsing, keyword gap benchmarking, bullet rewriting, and interactive technical interviews.",
    features: [
      "ATS compatibility scoring (0–100)",
      "Skill gap analysis & 90-day roadmaps",
      "AI mock interview rubric feedback",
      "Custom branding & API access",
    ],
    ctaLabel: "Try Live Tool",
    ctaHref: "/resume-analyzer",
    image: aiSolutionsImg,
  },
  {
    id: "on-demand",
    category: "Delivery",
    badge: "Turnkey Stack",
    title: "On-Demand Delivery & Dispatch Suite",
    subtitle: "Food, grocery, courier & dark-store fulfillment",
    desc: "Complete ecosystem with customer apps (iOS/Android), rider navigation, vendor console, and live dispatch heatmap.",
    features: [
      "Real-time GPS rider tracking",
      "Automated batch dispatch & SLAs",
      "Split merchant payouts & coupons",
      "Kitchen/picker companion console",
    ],
    ctaLabel: "Request Demo",
    image: logisticsDeliveryImg,
  },
  {
    id: "healthcare-wellness",
    category: "HealthTech",
    badge: "Ready to Brand",
    title: "Telehealth Video Clinic & EHR Suite",
    subtitle: "Encrypted video consults, booking & e-prescriptions",
    desc: "Built for clinics, diagnostic labs, and healthcare startups needing reliable video appointments, patient histories, and digital prescriptions.",
    features: [
      "Low-latency WebRTC video rooms",
      "Doctor calendar & token queues",
      "Instant PDF e-prescriptions",
      "Online payment & refund tracking",
    ],
    ctaLabel: "Request Demo",
    image: telehealthImg,
  },
  {
    id: "ecommerce-marketplace",
    category: "Commerce",
    badge: "Multi-Vendor",
    title: "Marketplace & Quick Commerce Platform",
    subtitle: "B2C storefronts, B2B wholesale & vendor portals",
    desc: "Fast Next.js storefront paired with independent merchant dashboards, inventory sync, tax-ready invoices, and split settlements.",
    features: [
      "Instant catalog filtering & search",
      "Vendor payouts & commission rules",
      "UPI, Razorpay & Stripe checkout",
      "SEO-first SSR product pages",
    ],
    ctaLabel: "Request Demo",
    image: ecommerceMarketplaceImg,
  },
  {
    id: "education-entertainment",
    category: "EdTech",
    badge: "Cohort LMS",
    title: "Learning Management & Cohort Portal",
    subtitle: "Video courses, live classes, quizzes & certificates",
    desc: "Structured digital learning platform for academies, coaching institutes, and corporate upskilling programs.",
    features: [
      "Module gating & progress tracking",
      "Timed quizzes & assignments",
      "Verifiable completion certificates",
      "Instructor analytics dashboard",
    ],
    ctaLabel: "Request Demo",
    image: edtechLmsImg,
  },
  {
    id: "booking-services",
    category: "Operations",
    badge: "Custom ERP",
    title: "Booking, CRM & Operations Console",
    subtitle: "Clinic, hostel, salon, fleet & service automation",
    desc: "Flexible internal operations hub combining lead pipelines, recurring billing, appointment calendars, and role-based permissions.",
    features: [
      "Drag-and-drop workflow pipelines",
      "Automated reminders via WhatsApp/Email",
      "Invoice & GST billing automation",
      "Granular team RBAC access",
    ],
    ctaLabel: "Request Demo",
    image: enterpriseErpImg,
  },
];

const cats = ["All", "AI Suite", "Delivery", "HealthTech", "Commerce", "EdTech", "Operations"] as const;

const ProductsPage: React.FC = () => {
  const [active, setActive] = useState<(typeof cats)[number]>("All");
  const { openQuoteModal } = useModal();

  const visible = active === "All" ? catalog : catalog.filter((c) => c.category === active);

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Turnkey Software Products — NexoraLab Technologies"
        description="Launch faster with customizable, production-ready SaaS products: AI ATS engine, telehealth suite, delivery dispatch, marketplace, and LMS."
      />

      <section className="pb-12 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
                Turnkey Products
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.08] sm:leading-[1.05] font-['Space_Grotesk']">
                Launch in weeks with{" "}
                <span className="nx-shimmer-text">battle-tested foundations.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
                Skip months of boilerplate. Pick a customizable product stack
                and we&apos;ll brand, tailor, and deploy it on your own cloud
                with 100% source code ownership.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] p-1">
              {cats.map((c) => {
                const isActive = active === c;
                return (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={`relative rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive ? "text-white" : "text-[#475569] hover:text-[#0A0F1F]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="products-filter-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#0A0F1F]"
                      />
                    )}
                    <span className="relative z-10">{c}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FC] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.div
                layout
                key={p.id}
                id={p.id}
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
                className="scroll-mt-24"
              >
                <SpotlightCard className="nx-card h-full flex flex-col overflow-hidden">
                  <div className="relative h-48 overflow-hidden bg-[#0A0F1F]">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-md bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.08em] text-[#0052FF]">
                      {p.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#64748B]">
                        {p.category}
                      </p>
                      <h2 className="mt-1.5 text-xl font-bold text-[#0A0F1F] tracking-[-0.025em] font-['Space_Grotesk']">
                        {p.title}
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-[#0052FF]">
                        {p.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                        {p.desc}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs text-[#0A0F1F]">
                            <HiCheck className="text-[#0052FF] shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EEF2F6]">
                      {p.ctaHref ? (
                        <Link to={p.ctaHref} className="nx-btn-primary w-full py-2.5 text-xs">
                          <span>{p.ctaLabel}</span>
                          <HiArrowUpRight className="text-xs" />
                        </Link>
                      ) : (
                        <button
                          onClick={openQuoteModal}
                          className="nx-btn-dark w-full py-2.5 text-xs"
                        >
                          <span>{p.ctaLabel}</span>
                          <HiArrowRight className="text-xs" />
                        </button>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <section className="bg-white py-20">
        <Reveal className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
            Need a custom mix of modules?
          </h2>
          <p className="text-base text-[#475569] max-w-xl mx-auto">
            We customize workflows, payment gateways, UI branding, and cloud
            deployment to fit your exact business model.
          </p>
          <button onClick={openQuoteModal} className="nx-btn-primary px-7">
            <span>Schedule Product Walkthrough</span>
            <HiArrowRight className="text-sm" />
          </button>
        </Reveal>
      </section>
    </div>
  );
};

export default ProductsPage;
