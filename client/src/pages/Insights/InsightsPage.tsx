import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  HiSparkles,
  HiClock,
  HiArrowUpRight,
  HiUser,
  HiTag,
  HiEnvelope,
  HiCheckCircle,
} from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import { contentService } from "@/services/content.service";

import {
  insightsNextjsReactImg,
  insightsAiAgentsImg,
  insightsCloudDevopsImg,
  mobileFintechImg,
  enterpriseErpImg,
} from "@/assets/images";

interface Article {
  id: string;
  title: string;
  category: "ai" | "cloud" | "mobile" | "frontend" | "security" | string;
  categoryLabel: string;
  image: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  summary: string;
  tags: string[];
}

const defaultArticlesData: Article[] = [
  {
    id: "nextjs16-react19-enterprise",
    title: "Next.js 16 & React 19: Why Modern Full-Stack Dominates Enterprise SaaS in 2026",
    category: "frontend",
    categoryLabel: "Full-Stack Architecture",
    image: insightsNextjsReactImg,
    readTime: "6 min read",
    date: "Sep 12, 2026",
    author: "Vivek Kumar",
    authorRole: "Principal Solutions Architect",
    summary:
      "A technical deep-dive into Server Actions, Partial Prerendering (PPR), React Compiler optimizations, and how they reduce TTFB by 45% in high-load enterprise dashboards.",
    tags: ["Next.js 16", "React 19", "Performance", "SaaS Architecture"],
  },
  {
    id: "sub-15ms-ats-parsing-nlp",
    title: "Sub-15ms Neural ATS Parsing: Harnessing Vector Embeddings and OCR for Smart Hiring",
    category: "ai",
    categoryLabel: "AI & Data Intelligence",
    image: insightsAiAgentsImg,
    readTime: "8 min read",
    date: "Sep 08, 2026",
    author: "AI Research Pod",
    authorRole: "NexoraLab AI Labs",
    summary:
      "How NexoraLab engineered proprietary OCR tokenizers and vector similarity pipelines in PostgreSQL to benchmark candidates against complex job descriptions in milliseconds.",
    tags: ["AI ATS", "FastAPI", "Vector Embeddings", "pgvector"],
  },
  {
    id: "kubernetes-cost-optimization-sre",
    title: "Kubernetes FinOps: Cutting AWS Multi-Region Cluster Spend by 64% without Sacrificing Uptime",
    category: "cloud",
    categoryLabel: "Cloud & DevOps",
    image: insightsCloudDevopsImg,
    readTime: "7 min read",
    date: "Aug 29, 2026",
    author: "DevOps Infrastructure Team",
    authorRole: "Site Reliability Engineers",
    summary:
      "A practical blueprint on spot instance orchestration, Karpenter horizontal auto-scaling, Helm chart governance, and Prometheus telemetry alerting.",
    tags: ["AWS EKS", "Kubernetes", "FinOps", "DevOps CI/CD"],
  },
  {
    id: "flutter-vs-react-native-2026",
    title: "Flutter vs. React Native in 2026: Architectural Benchmarks for Enterprise Mobile Apps",
    category: "mobile",
    categoryLabel: "Mobile Engineering",
    image: mobileFintechImg,
    readTime: "5 min read",
    date: "Aug 15, 2026",
    author: "Mobile Engineering Pod",
    authorRole: "Senior Mobile Architects",
    summary:
      "Comparing Impeller rendering engine performance with React Native Fabric architecture across battery drain, startup cold boot times, and cross-platform native bridging.",
    tags: ["Flutter", "React Native", "iOS", "Android"],
  },
  {
    id: "zero-trust-devsecops-pipeline",
    title: "Zero Trust DevSecOps: Automated SAST/DAST and Secret Hardening in GitHub Actions",
    category: "security",
    categoryLabel: "Cybersecurity",
    image: enterpriseErpImg,
    readTime: "9 min read",
    date: "Aug 02, 2026",
    author: "Security & Compliance Lead",
    authorRole: "ISO 27001 Auditor",
    summary:
      "Integrating automated vulnerability scanning (Snyk, SonarQube, GitGuardian) into continuous release pipelines to achieve ISO 27001 and SOC 2 readiness seamlessly.",
    tags: ["DevSecOps", "ISO 27001", "OWASP Top 10", "GitHub Actions"],
  },
];

const InsightsPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>(defaultArticlesData);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { openQuoteModal } = useModal();

  useEffect(() => {
    const fetchDynamicInsights = async () => {
      try {
        const dynamicItems = await contentService.getContent("insights");
        if (dynamicItems && dynamicItems.length > 0) {
          const mappedDynamic: Article[] = dynamicItems.map((item: any) => ({
            id: item._id || item.slug || String(Date.now()),
            title: item.title,
            category: (item.category || "ai").toLowerCase(),
            categoryLabel: item.category || "Engineering",
            image: item.imageUrl || insightsAiAgentsImg,
            readTime: item.readTime || "5 min read",
            date: new Date(item.createdAt || Date.now()).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            author: item.author?.name || item.authorName || "Vikram Sah",
            authorRole: item.author?.role || "Principal Architect",
            summary: item.excerpt || item.description || item.content?.substring(0, 150) + "..." || "",
            tags: Array.isArray(item.tags) ? item.tags : (item.tags ? String(item.tags).split(",").map((t: string) => t.trim()) : ["Engineering"]),
          }));
          setArticles([...mappedDynamic, ...defaultArticlesData]);
        }
      } catch (e) {
        console.warn("Using default articles data:", e);
      }
    };
    fetchDynamicInsights();
  }, []);

  const filteredArticles =
    activeCategory === "all"
      ? articles
      : articles.filter((a) => a.category.toLowerCase().includes(activeCategory.toLowerCase()));

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setIsSubscribed(true);
  };

  return (
    <>
      <SEO
        title="Engineering Insights & Tech Blogs | NexoraLab Technologies"
        description="Read technical articles, architecture teardowns, and engineering insights on Next.js 16, React 19, Generative AI, Cloud DevOps, and Mobile Engineering from NexoraLab Technologies."
        keywords={[
          "software engineering blog",
          "React 19 architecture insights",
          "Next.js performance optimization",
          "AI engineering articles India",
          "cloud infrastructure best practices",
          "tech insights Siwan Bihar",
          "NexoraLab technology articles",
        ]}
        canonical="https://nexoralabtechnologies.in/insights"
      />

      <div className="relative min-h-screen bg-transparent pt-36 sm:pt-40 md:pt-44 pb-24">
        {/* Subtle top radial spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[#0066FF]/[0.08] blur-[160px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#00D2FF]">Engineering Insights</span>
          </div>

          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
              <span>Engineering Knowledge Base</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-[-0.03em] font-['Outfit']">
              Architectural insights &amp;{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                tech blueprints
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl">
              Technical deep-dives, production retrospectives, and practical architecture guides from our principal software engineers.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mt-10 flex flex-wrap gap-2 pb-4 border-b border-white/[0.06]">
            {[
              { id: "all", label: "All Insights" },
              { id: "frontend", label: "Full-Stack & Web" },
              { id: "ai", label: "AI & ATS Intelligence" },
              { id: "cloud", label: "Cloud & DevOps" },
              { id: "mobile", label: "Mobile Engineering" },
              { id: "security", label: "Cybersecurity" },
            ].map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-[#050814]"
                      : "bg-white/[0.02] text-slate-400 hover:text-white hover:bg-white/[0.06] border border-white/[0.08]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Articles Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredArticles.map((art) => (
              <article
                key={art.id}
                className="group rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 overflow-hidden backdrop-blur-xl transition-all duration-200 hover:border-white/[0.18] hover:bg-[#0d1426] flex flex-col justify-between h-full shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div>
                  {/* Article Cover Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900 border-b border-white/[0.08]">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/35 to-transparent" />
                    <span className="absolute top-3.5 left-3.5 rounded-md bg-[#050814]/85 border border-white/[0.12] px-2.5 py-1 text-[10px] font-mono text-[#00D2FF] backdrop-blur-md">
                      {art.categoryLabel}
                    </span>
                    <span className="absolute top-3.5 right-3.5 flex items-center gap-1 rounded-md bg-[#050814]/85 border border-white/[0.1] px-2.5 py-1 text-[10px] font-mono text-slate-300 backdrop-blur-md">
                      <HiClock className="text-[#00D2FF]" /> {art.readTime}
                    </span>
                  </div>

                  <div className="p-6 pb-0">
                    <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#00D2FF] transition-colors leading-snug font-['Outfit']">
                      {art.title}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed font-normal line-clamp-3">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-5">
                  <div className="pt-4 border-t border-white/[0.06]">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-3.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] border border-white/[0.08] text-[#00D2FF] font-semibold text-[11px]">
                          {art.author.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <span className="font-semibold text-slate-200 block text-[11px] truncate">{art.author}</span>
                          <span className="text-[10px] font-mono text-slate-500">{art.date}</span>
                        </div>
                      </div>

                      <button
                        onClick={openQuoteModal}
                        aria-label="Discuss architecture"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-400 group-hover:bg-white group-hover:text-[#050814] group-hover:border-transparent transition-all cursor-pointer"
                      >
                        <HiArrowUpRight />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {art.tags.slice(0, 3).map((t, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-white/[0.03] border border-white/[0.07] px-2 py-0.5 text-[10px] font-mono text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter Lead Magnet */}
          <div className="mt-20 rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0c1428] to-[#070b16] p-7 sm:p-12 backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="max-w-xl text-center lg:text-left">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF] block mb-2">
                Engineering Dispatch
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit']">
                Get Bi-Weekly Architecture Blueprints
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Join 12,000+ tech leaders receiving deep-dives on Next.js, LLMs, microservices, and cloud optimization.
              </p>
            </div>

            <div className="w-full lg:w-auto shrink-0">
              {isSubscribed ? (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500/[0.1] border border-emerald-500/25 px-6 py-3.5 text-emerald-400 text-xs sm:text-sm font-semibold">
                  <HiCheckCircle className="text-lg shrink-0" />
                  <span>Subscribed! Check your inbox for the welcome pack.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex items-center">
                    <HiEnvelope className="absolute left-3.5 text-slate-500 text-base pointer-events-none" />
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your work email"
                      required
                      className="w-full sm:w-72 rounded-xl border border-white/[0.1] bg-[#0a0f1d] py-3 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-slate-500 outline-none focus:border-[#00D2FF]/60"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,102,255,0.45)] transition hover:brightness-110 active:scale-[0.98] shrink-0 cursor-pointer"
                  >
                    Subscribe Free →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InsightsPage;
