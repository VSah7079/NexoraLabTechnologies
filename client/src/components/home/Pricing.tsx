import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiCheck, HiArrowRight } from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";
import { Reveal } from "@/components/common/MotionPrimitives";

type CategoryKey = "tech" | "marketing" | "retainer";

interface Plan {
  name: string;
  badge: string;
  inr: string;
  usd: string;
  period: string;
  desc: string;
  featured?: boolean;
  features: string[];
}

const plansByCategory: Record<CategoryKey, Plan[]> = {
  tech: [
    {
      name: "Business Website",
      badge: "Fast Launch",
      inr: "₹24,999",
      usd: "$399",
      period: "one-time",
      desc: "Modern responsive website with sharp branding, SEO basics, and lead capture.",
      features: [
        "Up to 6 custom-designed pages",
        "Tailwind + Framer Motion animations",
        "WhatsApp, contact & quote forms",
        "Mobile-first speed & basic SEO",
        "Domain, SSL & live deploy setup",
      ],
    },
    {
      name: "Custom Web / SaaS MVP",
      badge: "Most Popular",
      inr: "₹1,49,000",
      usd: "$1,999",
      period: "starting",
      featured: true,
      desc: "Full-stack React + Node.js product with auth, admin CMS, and payments.",
      features: [
        "Custom UI/UX system in Figma",
        "React/Next.js frontend + Node.js API",
        "Admin dashboard, RBAC & database",
        "Razorpay / Stripe payment integration",
        "Weekly live Friday sprint demos",
      ],
    },
    {
      name: "Mobile App MVP",
      badge: "iOS + Android",
      inr: "₹1,99,000",
      usd: "$2,599",
      period: "starting",
      desc: "Cross-platform Flutter or React Native app ready for Play Store & App Store.",
      features: [
        "Single codebase for Android & iOS",
        "Push notifications, auth & APIs",
        "Admin panel & analytics tracking",
        "Store publishing & QA support",
        "100% source code & IP ownership",
      ],
    },
  ],
  marketing: [
    {
      name: "Local Growth",
      badge: "Best for SMEs",
      inr: "₹14,999",
      usd: "$249",
      period: "/ month",
      desc: "For clinics, institutes, and local businesses wanting steady daily leads.",
      features: [
        "Google Business Profile & Maps SEO",
        "12 posts + 4 reels creatives / month",
        "Meta (IG & FB) lead ads management",
        "WhatsApp lead routing setup",
        "Monthly lead & reach report",
      ],
    },
    {
      name: "Performance Scale",
      badge: "Most Popular",
      inr: "₹29,999",
      usd: "$499",
      period: "/ month",
      featured: true,
      desc: "Aggressive paid acquisition across Google, Meta & YouTube with clear ROAS.",
      features: [
        "Google Search + Meta + YouTube Ads",
        "High-converting custom landing page",
        "Pixel, CAPI & GA4 event tracking",
        "Weekly creative testing & optimization",
        "Transparent CPL & ROAS review calls",
      ],
    },
    {
      name: "Full Tech + Growth",
      badge: "360° Partner",
      inr: "₹54,999",
      usd: "$849",
      period: "/ month",
      desc: "Your entire website, SEO, branding, and paid ad growth run by one team.",
      features: [
        "Ongoing website updates & speed care",
        "Full Google & Meta ad management",
        "Technical SEO & blog publishing",
        "Ad banners, decks & social creatives",
        "Dedicated strategist + developer",
      ],
    },
  ],
  retainer: [
    {
      name: "Hosting & AMC Care",
      badge: "Peace of Mind",
      inr: "₹7,999",
      usd: "$129",
      period: "/ month",
      desc: "Keep your site/app fast, backed up, secure, and updated every month.",
      features: [
        "Uptime monitoring & SSL renewal",
        "Weekly cloud backups & security patches",
        "Minor content & UI edits included",
        "Bug fixes & speed checks",
        "Priority WhatsApp support",
      ],
    },
    {
      name: "Dedicated Dev Pod",
      badge: "Most Popular",
      inr: "₹89,000",
      usd: "$1,299",
      period: "/ month",
      featured: true,
      desc: "Embedded full-stack engineer + PM oversight shipping continuous sprints.",
      features: [
        "Dedicated senior developer hours",
        "Direct Slack / WhatsApp / Git workflow",
        "Weekly demo & sprint planning",
        "QA checks & CI/CD deployments",
        "Pause or scale flexibly anytime",
      ],
    },
    {
      name: "AI & Automation Setup",
      badge: "One-Time",
      inr: "₹39,999",
      usd: "$599",
      period: "starting",
      desc: "Automate repetitive leads, WhatsApp replies, CRM sync, and reporting.",
      features: [
        "WhatsApp / web AI lead chatbot",
        "CRM & Google Sheets auto-sync",
        "Email & follow-up automation flows",
        "Custom AI document / PDF parsers",
        "Team training & documentation",
      ],
    },
  ],
};

const tabs: { key: CategoryKey; label: string }[] = [
  { key: "tech", label: "Web & App Builds" },
  { key: "marketing", label: "Digital Marketing & Ads" },
  { key: "retainer", label: "AMC, Pods & AI" },
];

interface PricingProps {
  compact?: boolean;
}

const Pricing: React.FC<PricingProps> = ({ compact = false }) => {
  const [category, setCategory] = useState<CategoryKey>("marketing");
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const { openQuoteModal } = useModal();

  const plans = plansByCategory[category];

  return (
    <section
      id="pricing"
      className={`relative bg-[#F6F8FC] border-y border-[#E2E8F0] ${
        compact ? "py-16 lg:py-24" : "py-20 lg:py-28"
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-4">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
                Transparent Pricing
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.08] font-['Space_Grotesk']">
                Clear packages for builds &amp;{" "}
                <span className="gradient-text">monthly growth.</span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#475569]">
                Zero hidden charges. Ad spend stays directly in your Google or
                Meta account — you only pay our transparent service fee.
              </p>
            </div>

            {/* Currency Toggle */}
            <div className="inline-flex self-start lg:self-auto items-center rounded-xl border border-[#CBD5E1] bg-white p-1">
              {(["INR", "USD"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    currency === c
                      ? "bg-[#0A0F1F] text-white"
                      : "text-[#475569] hover:text-[#0A0F1F]"
                  }`}
                >
                  {c === "INR" ? "₹ INR" : "$ USD"}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Category Tabs */}
        <div className="mb-10 inline-flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-sm">
          {tabs.map((t) => {
            const active = category === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setCategory(t.key)}
                className={`relative rounded-lg px-4 py-2 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                  active ? "text-white" : "text-[#475569] hover:text-[#0A0F1F]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pricing-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#0052FF]"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Plans Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={category + currency}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {plans.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${
                  p.featured
                    ? "bg-[#0052FF] text-white shadow-[0_24px_54px_-20px_rgba(0,82,255,0.52)] md:-translate-y-1"
                    : "bg-white border border-[#E2E8F0] text-[#0A0F1F] hover:border-[#CBD5E1] hover:shadow-lg"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.1em] ${
                      p.featured
                        ? "bg-white/20 text-white"
                        : "bg-[#EEF4FF] text-[#0052FF]"
                    }`}
                  >
                    {p.badge}
                  </span>

                  <h3 className="mt-4 text-2xl font-bold font-['Space_Grotesk']">
                    {p.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] font-['Space_Grotesk']">
                      {currency === "INR" ? p.inr : p.usd}
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        p.featured ? "text-white/80" : "text-[#64748B]"
                      }`}
                    >
                      {p.period}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      p.featured ? "text-white/85" : "text-[#475569]"
                    }`}
                  >
                    {p.desc}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <HiCheck
                          className={`mt-0.5 shrink-0 ${
                            p.featured ? "text-white" : "text-[#0052FF]"
                          }`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={openQuoteModal}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition cursor-pointer ${
                    p.featured
                      ? "bg-white text-[#0052FF] hover:bg-[#F5F8FF]"
                      : "bg-[#0A0F1F] text-white hover:bg-[#1A2542]"
                  }`}
                >
                  <span>Choose {p.name}</span>
                  <HiArrowRight className="text-sm" />
                </button>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-8 text-center text-xs text-[#64748B]">
          Need a tailored scope? Every plan can be customized — GST invoices
          available for Indian businesses.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
