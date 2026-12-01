import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";

const articles = [
  {
    id: "nextjs-enterprise-architecture",
    category: "Full-Stack Architecture",
    title: "Next.js 16 & React 19: Best Practices for High-Throughput Enterprise SaaS",
    excerpt:
      "Explore server-side rendering optimizations, edge caching strategies, and modular micro-frontend design for mission-critical web applications.",
    link: "/insights",
  },
  {
    id: "ai-resume-ats-engine",
    category: "Artificial Intelligence",
    title: "Building Scalable ATS Resume Analyzers with Vector Embeddings & OCR",
    excerpt:
      "A deep dive into semantic NLP parsing, skill extraction, vector indexing with pgvector, and automated candidate match scoring.",
    link: "/insights",
  },
  {
    id: "cloud-microservices-resilience",
    category: "Cloud & DevOps",
    title: "Microservices Resilience: Managing Kubernetes & Redis Under Peak Concurrency",
    excerpt:
      "Architectural patterns for zero-downtime blue/green deployments, circuit breakers, and distributed rate limiting on AWS EKS.",
    link: "/insights",
  },
];

const Insights: React.FC = () => {
  return (
    <section id="insights" className="relative overflow-hidden bg-transparent py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
            <span>Engineering Insights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
            Notes on software,{" "}
            <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
              AI &amp; cloud architecture
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
            Architectural blueprints and technical writeups from the NexoraLab engineering team on shipping resilient systems.
          </p>
        </div>

        {/* 3 Articles Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {articles.map((art, idx) => (
            <article
              key={idx}
              className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 p-6 sm:p-7 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.16] hover:bg-[#0d1426] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
            >
              <div>
                <span className="inline-block rounded-md bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-[10px] font-mono text-[#00D2FF] uppercase tracking-wider mb-4">
                  {art.category}
                </span>
                <h3 className="text-lg font-semibold text-white group-hover:text-[#00D2FF] transition leading-snug font-['Outfit']">
                  {art.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <Link
                  to={art.link}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00D2FF] hover:text-white transition"
                >
                  <span>Read Article</span>
                  <HiArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition hover:border-white/[0.2] hover:bg-white/[0.07]"
          >
            <span>View All Engineering Blogs</span>
            <HiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Insights;
