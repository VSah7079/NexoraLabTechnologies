import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";

const articles = [
  {
    id: "nextjs-enterprise-architecture",
    category: "SaaS Architecture",
    title: "Next.js 16 & React 19: Designing High-Throughput Enterprise Web Portals",
    excerpt:
      "How server rendering, edge caching, strict TypeScript contracts, and multi-tenant data isolation ensure sub-100ms page loads at scale.",
    link: "/insights",
  },
  {
    id: "cloud-microservices-resilience",
    category: "Cloud & DevOps",
    title: "Monolith to Microservices: Cutting AWS Cloud Bills by 64% Without Downtime",
    excerpt:
      "Practical patterns for breaking bottlenecks cleanly with Docker, Kubernetes autoscaling, Redis queues, and zero-downtime CI/CD releases.",
    link: "/insights",
  },
  {
    id: "agency-engagement-playbook",
    category: "Engineering Strategy",
    title: "Fixed-Scope MVP vs. Dedicated Team: Choosing the Right Agency Model",
    excerpt:
      "An executive guide for founders and CTOs on budgeting, timeline planning, IP protection, and structuring software agency partnerships.",
    link: "/insights",
  },
];

const Insights: React.FC = () => {
  return (
    <section id="insights" className="relative overflow-hidden bg-transparent py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center border-l-2 border-[#38BDF8] pl-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
            <span>Engineering Playbooks &amp; Insights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']">
            Guides on software,{" "}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
              cloud &amp; product strategy
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
            Technical guides and architecture lessons from NexoraLab principal engineers on shipping scalable products reliably.
          </p>
        </div>

        {/* 3 Articles Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {articles.map((art, idx) => (
            <article
              key={idx}
              className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-[#0D1017] p-6 sm:p-7 transition-all duration-200 hover:border-white/[0.18] hover:bg-[#131722] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
            >
              <div>
                <span className="inline-block rounded-md bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-[10px] font-mono text-[#38BDF8] uppercase tracking-wider mb-4">
                  {art.category}
                </span>
                <h3 className="text-lg font-semibold text-white group-hover:text-[#38BDF8] transition leading-snug font-['Outfit']">
                  {art.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <Link
                  to={art.link}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition"
                >
                  <span>Read Playbook</span>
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
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#0D1017] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition hover:border-white/[0.25] hover:bg-[#131722]"
          >
            <span>Browse All Engineering Blogs</span>
            <HiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Insights;
