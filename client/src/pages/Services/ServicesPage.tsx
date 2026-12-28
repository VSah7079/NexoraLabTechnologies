import React from "react";
import { Link } from "react-router-dom";
import {
  HiCodeBracket,
  HiDevicePhoneMobile,
  HiCpuChip,
  HiCloud,
  HiPaintBrush,
  HiChartBar,
  HiArrowRight,
  HiCheck,
} from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";

const serviceGroups = [
  {
    id: "software",
    icon: HiCodeBracket,
    num: "01",
    title: "Custom Web & SaaS Engineering",
    tagline: "Fast, resilient web platforms built to grow with your business.",
    description:
      "From marketing sites and internal admin consoles to full multi-tenant SaaS products, we engineer clean React, Next.js, and Node.js systems designed for speed and long-term maintainability.",
    features: [
      "React 19, Next.js & TypeScript frontends",
      "REST & GraphQL backend API architecture",
      "Auth, RBAC roles, audit trails & billing",
      "Database schema design & performance tuning",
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
      "We ship responsive consumer and field-operations mobile apps using Flutter and React Native — complete with offline caching, biometrics, push notifications, and store deployment.",
    features: [
      "Flutter & React Native cross-platform builds",
      "Live tracking, maps & real-time messaging",
      "Payment integration (Razorpay, Stripe, UPI)",
      "App Store & Play Store release handling",
    ],
    timeline: "6–12 Weeks",
    accent: "#00A8FF",
  },
  {
    id: "ai",
    icon: HiCpuChip,
    num: "03",
    title: "Applied AI & Workflow Automation",
    tagline: "Useful AI features wired directly into real workflows.",
    description:
      "Skip the hype. We build dependable AI features — resume and document parsers, semantic search over private company docs, smart chat assistants, and automated back-office workflows.",
    features: [
      "Private RAG & vector search pipelines",
      "Structured extraction from PDFs & forms",
      "Custom Gemini / OpenAI assistant workflows",
      "Guardrails, fallbacks & cost monitoring",
    ],
    timeline: "3–8 Weeks",
    accent: "#5B2EFF",
  },
  {
    id: "cloud",
    icon: HiCloud,
    num: "04",
    title: "Cloud Infrastructure & DevOps",
    tagline: "Predictable releases, clean security, and zero surprise outages.",
    description:
      "We architect practical AWS, GCP, and Vercel setups with automated CI/CD, containerization, uptime alerts, and database backup strategies tuned to your traffic stage.",
    features: [
      "Docker & GitHub Actions CI/CD pipelines",
      "AWS, GCP, Vercel & Render deployments",
      "SSL, rate-limiting, Helmet & security hardening",
      "Observability, logs & cost optimization",
    ],
    timeline: "2–6 Weeks",
    accent: "#0052FF",
  },
  {
    id: "design",
    icon: HiPaintBrush,
    num: "05",
    title: "Product Design & Design Systems",
    tagline: "Sharp interfaces that look credible on day one.",
    description:
      "We redesign dated software and build new products with strong typography, balanced whitespace, clear hierarchy, and reusable Figma-to-Tailwind component libraries.",
    features: [
      "Information architecture & UX wireframes",
      "High-fidelity responsive UI in Figma",
      "Design tokens & reusable React components",
      "Full website & dashboard redesign sprints",
    ],
    timeline: "2–5 Weeks",
    accent: "#00A8FF",
  },
  {
    id: "marketing",
    icon: HiChartBar,
    num: "06",
    title: "Technical SEO & Conversion Growth",
    tagline: "Make sure the right buyers find and trust your site.",
    description:
      "Clean semantic markup, fast Core Web Vitals, structured schema data, analytics setup, and landing page copy structured to convert visitors into qualified inquiries.",
    features: [
      "Core Web Vitals & Lighthouse tuning",
      "Technical SEO, sitemaps & JSON-LD schema",
      "Conversion copywriting & funnel audits",
      "GA4, Search Console & event tracking",
    ],
    timeline: "Ongoing / Sprint",
    accent: "#5B2EFF",
  },
];

const ServicesPage: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Services — Custom Software, Mobile, AI & Cloud | NexoraLab"
        description="Explore NexoraLab Technologies' software engineering services: custom web & SaaS apps, mobile development, applied AI, cloud DevOps, product design, and technical SEO."
      />

      {/* Header */}
      <section className="pb-14 lg:pb-20 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
              Services &amp; Capabilities
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.05] font-['Space_Grotesk']">
              Full-cycle engineering tailored to your{" "}
              <span className="gradient-text">stage and goals.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
              Bring us in for a single focused sprint — like a 100% website
              redesign or MVP launch — or partner with a dedicated engineering
              pod to ship your full roadmap.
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
              <div
                key={svc.id}
                id={svc.id}
                className="scroll-mt-24 nx-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC]"
                      style={{ color: svc.accent }}
                    >
                      <Icon className="text-xl" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#64748B]">
                      {svc.num} / TYPICAL: {svc.timeline.toUpperCase()}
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
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0052FF]/10 text-[#0052FF]"
                        >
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
              </div>
            );
          })}
        </div>
      </section>

      {/* Engagement CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
            Not sure which model fits best?
          </h2>
          <p className="text-base text-[#475569] max-w-xl mx-auto">
            Send us a short brief and we&apos;ll recommend the leanest path to
            launch with transparent milestone pricing.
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
