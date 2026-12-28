import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiXMark, HiArrowUpRight } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { SpotlightCard } from "@/components/common/MotionPrimitives";
import {
  insightsNextjsReactImg,
  insightsAiAgentsImg,
  insightsCloudDevopsImg,
  cloudSaasImg,
  mobileFintechImg,
  webSaasImg,
} from "@/assets/images";

interface Article {
  id: string;
  tag: "Frontend" | "Applied AI" | "Cloud" | "Design";
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
}

const articles: Article[] = [
  {
    id: "react-19-scale",
    tag: "Frontend",
    date: "Dec 2026",
    readTime: "6 min read",
    title: "Designing React 19 apps that stay fast past 100 screens",
    excerpt:
      "Practical patterns for route code-splitting, crisp motion, and zero-jank state updates in real SaaS codebases.",
    body: [
      "As SaaS products grow, the first performance bottleneck is rarely React rendering — it's shipping every route, chart library, and admin console inside one monolithic bundle.",
      "Splitting secondary, AI, and admin routes with React.lazy + Suspense immediately cuts initial JavaScript in half. Pair that with GPU-composited transforms (opacity, transform, clip-path) and your interface stays locked at 60fps even on mid-tier laptops.",
      "Finally, establish reusable design primitives early: consistent spacing, typographic rhythm, and token-driven colors eliminate visual drift and speed up every feature sprint.",
    ],
    image: insightsNextjsReactImg,
  },
  {
    id: "reliable-ai-features",
    tag: "Applied AI",
    date: "Nov 2026",
    readTime: "5 min read",
    title: "Shipping reliable AI features without runaway API bills",
    excerpt:
      "Structured JSON schemas, smart fallback models, and caching lessons from our production hiring tools.",
    body: [
      "Demoing an LLM prompt takes ten minutes. Making it dependable for thousands of users takes disciplined engineering: strict JSON schema extraction, fallback model lists, and graceful error handling.",
      "For cost control, keep system prompts concise, truncate excessive user input safely, and cache deterministic outputs where appropriate. Track latency and token usage per endpoint right from week one.",
    ],
    image: insightsAiAgentsImg,
  },
  {
    id: "pragmatic-cloud",
    tag: "Cloud",
    date: "Oct 2026",
    readTime: "7 min read",
    title: "Simple zero-downtime deployment setups for growing teams",
    excerpt:
      "Why most early products don't need complex Kubernetes clusters — and when it actually makes sense to scale up.",
    body: [
      "Over-engineering infrastructure kills velocity. A clean Node.js API with Helmet, rate limiting, automated health checks, managed MongoDB/PostgreSQL, and CDN-hosted static builds serves tens of thousands of users comfortably.",
      "Graduate to containers and horizontal orchestration only when real traffic patterns, compliance isolation, or multi-region latency demand it.",
    ],
    image: insightsCloudDevopsImg,
  },
  {
    id: "light-first-b2b",
    tag: "Design",
    date: "Sep 2026",
    readTime: "4 min read",
    title: "Why crisp light-first interfaces convert better for agencies",
    excerpt:
      "Replacing noisy neon gradients with clear hierarchy, breathing room, and logo-driven accent restraint.",
    body: [
      "When every software website uses dark neon gradients and glowing boxes, visitors stop noticing the brand. Restraint stands out instantly.",
      "Pairing a calm porcelain/white canvas with sharp ink typography, generous spacing, and one high-contrast dark anchor band gives your logo colors genuine authority.",
    ],
    image: cloudSaasImg,
  },
  {
    id: "mobile-ux-speed",
    tag: "Frontend",
    date: "Aug 2026",
    readTime: "5 min read",
    title: "Shipping smooth Flutter & React Native fintech flows",
    excerpt:
      "Optimistic states, skeleton feedback, and resilient offline caching for everyday mobile payments.",
    body: [
      "Perceived speed matters more than raw benchmarks. Instant button feedback, clear loading states, and safe idempotency keys on payment calls make mobile finance apps feel trustworthy.",
    ],
    image: mobileFintechImg,
  },
  {
    id: "redesign-without-breakage",
    tag: "Design",
    date: "Jul 2026",
    readTime: "6 min read",
    title: "Executing a 100% website redesign without breaking APIs",
    excerpt:
      "How we separate presentation tokens from backend services so redesign sprints ship safely and fast.",
    body: [
      "A complete visual overhaul should never put live forms, authentication, or CMS data at risk. Keep service modules untouched, define fresh CSS tokens, migrate page layouts in focused batches, and verify every build cleanly with TypeScript.",
    ],
    image: webSaasImg,
  },
];

const tags = ["All", "Frontend", "Applied AI", "Cloud", "Design"] as const;

const InsightsPage: React.FC = () => {
  const [filter, setFilter] = useState<(typeof tags)[number]>("All");
  const [selected, setSelected] = useState<Article | null>(null);

  const visible = filter === "All" ? articles : articles.filter((a) => a.tag === filter);

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Engineering Insights & Blog — NexoraLab Technologies"
        description="Practical essays on React 19, product design, applied AI engineering, and scalable cloud architecture."
      />

      <section className="pb-12 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
              Engineering Journal
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.06] font-['Space_Grotesk']">
              Practical notes from our{" "}
              <span className="nx-shimmer-text">build desk.</span>
            </h1>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] p-1">
            {tags.map((t) => {
              const active = filter === t;
              return (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                    active ? "text-white" : "text-[#475569] hover:text-[#0A0F1F]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="insights-filter"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#0A0F1F]"
                    />
                  )}
                  <span className="relative z-10">{t}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FC] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((a) => (
              <motion.article
                layout
                key={a.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <SpotlightCard className="nx-card h-full overflow-hidden flex flex-col">
                  <button
                    onClick={() => setSelected(a)}
                    className="group flex h-full flex-col text-left cursor-pointer"
                  >
                    <div className="h-48 overflow-hidden bg-[#0A0F1F]">
                      <img
                        src={a.image}
                        alt={a.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center gap-2 text-[11px] font-mono text-[#64748B]">
                          <span className="font-semibold text-[#0052FF] uppercase">{a.tag}</span>
                          <span>•</span>
                          <span>{a.date}</span>
                          <span>•</span>
                          <span>{a.readTime}</span>
                        </div>
                        <h2 className="mt-3 text-lg font-bold text-[#0A0F1F] group-hover:text-[#0052FF] transition-colors font-['Space_Grotesk']">
                          {a.title}
                        </h2>
                        <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                          {a.excerpt}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#0052FF]">
                        <span>Read note</span>
                        <HiArrowUpRight className="text-xs" />
                      </span>
                    </div>
                  </button>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Reader Modal */}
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
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl my-auto"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 border border-[#E2E8F0] text-[#0A0F1F] cursor-pointer hover:bg-[#F1F5F9]"
              >
                <HiXMark className="text-lg" />
              </button>
              <div className="h-56 overflow-hidden bg-[#0A0F1F]">
                <img src={selected.image} alt={selected.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-7 sm:p-9 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#64748B]">
                  <span className="font-semibold text-[#0052FF] uppercase">{selected.tag}</span>
                  <span>•</span>
                  <span>{selected.date}</span>
                  <span>•</span>
                  <span>{selected.readTime}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] leading-tight font-['Space_Grotesk']">
                  {selected.title}
                </h2>
                <div className="space-y-4 text-[15px] text-[#334155] leading-[1.75] pt-2">
                  {selected.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InsightsPage;
