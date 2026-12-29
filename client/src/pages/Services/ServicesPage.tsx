import React from "react";
import { Link } from "react-router-dom";
import {
  HiCodeBracket,
  HiDevicePhoneMobile,
  HiCpuChip,
  HiCloud,
  HiPaintBrush,
  HiMegaphone,
  HiMagnifyingGlassCircle,
  HiWrenchScrewdriver,
  HiArrowRight,
  HiCheck,
} from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";

const serviceGroups = [
  {
    id: "software",
    icon: HiCodeBracket,
    num: "01",
    title: "Custom Web & SaaS Engineering",
    tagline: "Fast, resilient websites & web platforms built to grow.",
    description:
      "From business websites and e-commerce stores to internal admin CMS panels and multi-tenant SaaS products, we build clean React, Next.js, and Node.js systems.",
    features: [
      "Business websites, landing pages & portals",
      "React 19, Next.js & TypeScript frontends",
      "REST/GraphQL APIs, Auth, RBAC & payments",
      "Admin CMS dashboards & analytics panels",
    ],
    timeline: "4–10 Weeks",
    accent: "#0052FF",
  },
  {
    id: "mobile",
    icon: HiDevicePhoneMobile,
    num: "02",
    title: "Mobile App Development",
    tagline: "Smooth iOS & Android apps from a single high-velocity codebase.",
    description:
      "Consumer, delivery, booking, and enterprise mobile apps in Flutter and React Native — complete with offline caching, live tracking, payments, and store launch.",
    features: [
      "Flutter & React Native cross-platform builds",
      "Live GPS tracking, maps & real-time chat",
      "Razorpay, Stripe & UPI checkout integration",
      "App Store & Play Store deployment support",
    ],
    timeline: "6–12 Weeks",
    accent: "#00A8FF",
  },
  {
    id: "ai",
    icon: HiCpuChip,
    num: "03",
    title: "Applied AI & Workflow Automation",
    tagline: "Practical AI features & WhatsApp/CRM automation that save hours.",
    description:
      "From resume & invoice parsers and private RAG search to automated WhatsApp lead responders and CRM workflows that run 24/7.",
    features: [
      "WhatsApp, web chat & lead-qualifying AI bots",
      "Private RAG & semantic search over documents",
      "Structured extraction from PDFs & forms",
      "CRM, Google Sheets & webhook automations",
    ],
    timeline: "3–8 Weeks",
    accent: "#5B2EFF",
  },
  {
    id: "marketing",
    icon: HiMegaphone,
    num: "04",
    title: "Performance Ads & Paid Growth",
    tagline: "Google Ads, Meta Ads & YouTube campaigns built for real leads & ROAS.",
    description:
      "Stop wasting ad budget on clicks that don't convert. We combine sharp ad creatives, high-converting landing pages, proper pixel tracking, and weekly optimization.",
    features: [
      "Google Search, Display & YouTube Ads",
      "Meta (Instagram & Facebook) Lead & Sales Ads",
      "High-converting landing pages & retargeting funnels",
      "Meta Pixel, CAPI, GA4 & weekly ROAS reporting",
    ],
    timeline: "Monthly / Campaign",
    accent: "#0052FF",
  },
  {
    id: "seo",
    icon: HiMagnifyingGlassCircle,
    num: "05",
    title: "SEO, Social Media & Content",
    tagline: "Rank on Google Search & Maps and build daily brand trust.",
    description:
      "Full-funnel organic growth covering Local SEO, technical site audits, blog content, Instagram/Facebook/LinkedIn management, and short-form video direction.",
    features: [
      "Local SEO (Google Business Profile & Maps)",
      "Technical SEO, schema markup & keyword content",
      "Instagram, Facebook, LinkedIn & YouTube handling",
      "Reels concepts, carousels & posting calendars",
    ],
    timeline: "Monthly Retainer",
    accent: "#00A8FF",
  },
  {
    id: "design",
    icon: HiPaintBrush,
    num: "06",
    title: "Branding, UI/UX & Creative Studio",
    tagline: "Logos, websites, pitch decks & ad creatives that stand out.",
    description:
      "We craft cohesive visual identities, clean Figma product interfaces, company decks, brochures, and scroll-stopping creatives tailored to your exact brand colors.",
    features: [
      "Logo design, color systems & brand guidelines",
      "Figma UI/UX wireframes & interactive prototypes",
      "Social media & paid ad banner design kits",
      "Investor pitch decks & company brochures",
    ],
    timeline: "2–5 Weeks",
    accent: "#5B2EFF",
  },
  {
    id: "cloud",
    icon: HiCloud,
    num: "07",
    title: "Cloud Infrastructure & Security",
    tagline: "Predictable releases, clean security & zero surprise outages.",
    description:
      "AWS, GCP, Vercel, and VPS deployments with automated CI/CD, SSL, daily backups, API security hardening, and performance monitoring.",
    features: [
      "Docker & GitHub Actions CI/CD pipelines",
      "AWS, GCP, Vercel & custom VPS hosting",
      "Helmet, rate limiting, CORS & security audits",
      "Monitoring, automated backups & cost tuning",
    ],
    timeline: "2–6 Weeks",
    accent: "#0052FF",
  },
  {
    id: "support",
    icon: HiWrenchScrewdriver,
    num: "08",
    title: "Maintenance, QA & Dedicated Pods",
    tagline: "Reliable long-term engineering & growth support after launch.",
    description:
      "Annual maintenance contracts (AMC), QA testing, bug fixes, feature updates, and dedicated full-time pods integrated right into your workflow.",
    features: [
      "Website & app AMC, updates & security patches",
      "Automated & manual QA regression testing",
      "Dedicated developers, designers & ad managers",
      "Direct WhatsApp / Slack priority response",
    ],
    timeline: "Monthly Retainer",
    accent: "#00A8FF",
  },
];

const marketingPackages = [
  {
    name: "Local Growth",
    badge: "Best for SMEs",
    desc: "Ideal for clinics, local brands, coaching institutes, and regional businesses.",
    items: [
      "Google Business Profile & Local SEO setup",
      "12 social media posts + 4 reels/month",
      "Meta Lead Ads campaign management",
      "Monthly performance & lead report",
    ],
  },
  {
    name: "Performance Scale",
    badge: "Most Popular",
    featured: true,
    desc: "For growing brands actively scaling leads, app installs, or online sales.",
    items: [
      "Google Search + Meta Ads (FB & IG)",
      "Custom high-converting landing page",
      "Pixel, CAPI & GA4 conversion tracking",
      "Weekly ad creative refresh & ROAS calls",
    ],
  },
  {
    name: "Full Tech + Growth",
    badge: "All-in-One",
    desc: "Product engineering, website updates, SEO, and paid ads under one roof.",
    items: [
      "Website / app updates & speed optimization",
      "Google, Meta & YouTube ad management",
      "Technical SEO + content publishing",
      "Dedicated engineer + growth strategist",
    ],
  },
];

const ServicesPage: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Custom Software, Website, App, AI & Ads Services | Bihar No. 1 Agency — NexoraLab"
        description="Get custom websites, Android/iOS mobile apps, SaaS, CRM/ERP, e-commerce, AI automation, Google & Meta Ads, and SEO built by Bihar's No. 1 software agency — NexoraLab Technologies."
        keywords={[
          "custom software development services Bihar",
          "website development services Patna Siwan",
          "mobile app development agency Bihar",
          "build business website Bihar",
          "ecommerce website maker Bihar",
          "CRM ERP development company India",
          "AI chatbot WhatsApp automation Bihar",
          "Google Ads Meta Ads agency Bihar",
          "SEO services company Bihar",
          "software agency for project development",
          "UI UX design services India",
          "Bihar no 1 software agency services",
        ]}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "NexoraLab Technologies Services",
            itemListElement: serviceGroups.map((s, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: s.title,
              description: s.tagline,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://nexoralabtechnologies.com/" },
              { "@type": "ListItem", position: 2, name: "Services", item: "https://nexoralabtechnologies.com/services" },
            ],
          },
        ]}
      />

      {/* Header */}
      <section className="pb-14 lg:pb-20 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
              Services &amp; Capabilities
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.08] sm:leading-[1.05] font-['Space_Grotesk']">
              Software engineering meets{" "}
              <span className="nx-shimmer-text">performance growth.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
              Most companies split tech and marketing across disconnected
              vendors. NexoraLab builds your product, designs your brand, runs
              your Google &amp; Meta Ads, and scales your organic reach as one
              coordinated team.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-[#F6F8FC] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-6">
          {serviceGroups.map((svc) => {
            const Icon = svc.icon;
            return (
              <Reveal key={svc.id} y={16}>
                <SpotlightCard
                  className="scroll-mt-24 nx-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  <div id={svc.id} className="lg:col-span-5 space-y-4 scroll-mt-28">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC]"
                        style={{ color: svc.accent }}
                      >
                        <Icon className="text-xl" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#64748B]">
                        {svc.num} / {svc.timeline.toUpperCase()}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
                      {svc.title}
                    </h2>
                    <p className="text-sm font-semibold text-[#0052FF]">
                      {svc.tagline}
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                      {svc.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 lg:pt-6">
                    <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#64748B] mb-3.5">
                      What&apos;s Included
                    </p>
                    <ul className="space-y-3">
                      {svc.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#0A0F1F]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0052FF]/10 text-[#0052FF]">
                            <HiCheck className="text-xs" />
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-2 flex lg:justify-end lg:pt-6">
                    <button
                      onClick={openQuoteModal}
                      className="nx-btn-dark px-5 py-2.5 text-xs whitespace-nowrap"
                    >
                      <span>Get Estimate</span>
                      <HiArrowRight className="text-xs" />
                    </button>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Growth & Ads Packages */}
      <section className="bg-[#EEF4FF] py-20 lg:py-24 border-b border-[#D8E4FA]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
              Marketing &amp; Ads Plans
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
              Flexible growth retainers built around leads &amp; ROI.
            </h2>
            <p className="text-sm sm:text-base text-[#334155]">
              Ad spend goes directly to your Google/Meta account — zero hidden
              markup, 100% transparent reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketingPackages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${
                  pkg.featured
                    ? "bg-[#0052FF] text-white shadow-[0_24px_54px_-20px_rgba(0,82,255,0.55)]"
                    : "bg-white border border-[#D8E4FA] text-[#0A0F1F]"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.1em] ${
                      pkg.featured
                        ? "bg-white/20 text-white"
                        : "bg-[#EEF4FF] text-[#0052FF]"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold font-['Space_Grotesk']">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      pkg.featured ? "text-white/85" : "text-[#475569]"
                    }`}
                  >
                    {pkg.desc}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <HiCheck
                          className={`mt-0.5 shrink-0 ${
                            pkg.featured ? "text-white" : "text-[#0052FF]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={openQuoteModal}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition cursor-pointer ${
                    pkg.featured
                      ? "bg-white text-[#0052FF] hover:bg-[#F5F8FF]"
                      : "bg-[#0A0F1F] text-white hover:bg-[#1A2542]"
                  }`}
                >
                  <span>Request Custom Quote</span>
                  <HiArrowRight className="text-sm" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
            Want a combined software + marketing roadmap?
          </h2>
          <p className="text-base text-[#475569] max-w-xl mx-auto">
            Share your business goals and we&apos;ll send a tailored build &amp;
            growth plan with transparent pricing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button onClick={openQuoteModal} className="nx-btn-primary">
              <span>Request Free Proposal</span>
              <HiArrowRight className="text-sm" />
            </button>
            <Link to="/meeting" className="nx-btn-secondary">
              <span>Book a 20-Min Call</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
