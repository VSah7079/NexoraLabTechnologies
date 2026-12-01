import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiStar,
  HiShieldCheck,
  HiBuildingOffice2,
  HiMagnifyingGlass,
  HiSparkles,
  HiArrowRight,
  HiChatBubbleBottomCenterText,
  HiCheckBadge,
  HiRocketLaunch,
  HiGlobeAlt,
  HiClock,
} from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { contentService } from "@/services/content.service";

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  category?: string;
  rating: number;
  review: string;
  avatarUrl?: string;
  order?: number;
}

const defaultTestimonials: TestimonialItem[] = [
  {
    id: "t1",
    name: "Rahul Sharma",
    company: "TechNova Pvt. Ltd.",
    role: "Chief Executive Officer & Founder",
    category: "Enterprise SaaS",
    rating: 5,
    avatarUrl: "/testimonials/client-1.webp",
    review:
      "NexoraLab Technologies delivered an outstanding enterprise ERP and analytics suite that completely transformed our multi-branch operations, accelerating processing speed by 400% with zero downtime.",
  },
  {
    id: "t2",
    name: "Priya Verma",
    company: "EduSmart Platforms",
    role: "Product Director",
    category: "EdTech & Mobile",
    rating: 5,
    avatarUrl: "/testimonials/client-2.webp",
    review:
      "World-class engineering craftsmanship! The React 19 UI/UX redesign and microservices revamp gave our learning platform an ultra-premium feel with flawless sub-50ms page transitions.",
  },
  {
    id: "t3",
    name: "Amit Singh",
    company: "HealthCare Plus",
    role: "Managing Director",
    category: "HealthTech & Telemedicine",
    rating: 5,
    avatarUrl: "/testimonials/client-3.webp",
    review:
      "The HIPAA-compliant hospital management & telemetry analytics suite engineered by NexoraLab exceeded every expectation. Their attention to data privacy, audit trails, and speed is unmatched.",
  },
  {
    id: "t4",
    name: "Sneha Patel",
    company: "Retail Hub Global",
    role: "Chief Technology Officer",
    category: "FinTech & E-Commerce",
    rating: 5,
    avatarUrl: "/testimonials/client-4.webp",
    review:
      "Remarkable 24/7 support, scalable Kubernetes microservices architecture, and zero-compromise engineering standards. NexoraLab became our dedicated long-term technology backbone.",
  },
  {
    id: "t5",
    name: "Sarah Jenkins",
    company: "Apex Recruiters USA",
    role: "Head of Global Talent Acquisition",
    category: "AI & Talent Intelligence",
    rating: 5,
    avatarUrl: "",
    review:
      "The AI resume parser and smart matching suite built by NexoraLab reduced our applicant screening cycle from 4 days to less than 15 minutes. Pure engineering genius!",
  },
  {
    id: "t6",
    name: "Carlos Mendez",
    company: "FinVantage Global",
    role: "VP of Engineering",
    category: "FinTech & Payments",
    rating: 5,
    avatarUrl: "",
    review:
      "Our multi-currency settlement gateway processed over $40M in transaction volume without a single glitch during peak holiday traffic. Extremely grateful to the NexoraLab team.",
  },
];

const categoryFilters = [
  "All Reviews",
  "Enterprise SaaS",
  "AI & Talent Intelligence",
  "FinTech & Payments",
  "HealthTech & Telemedicine",
  "EdTech & Mobile",
];

const TestimonialsPage: React.FC = () => {
  const [items, setItems] = useState<TestimonialItem[]>(defaultTestimonials);
  const [selectedCategory, setSelectedCategory] = useState<string>("All Reviews");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const cmsData = await contentService.getContent("testimonials");
        if (cmsData && cmsData.length > 0) {
          const mapped: TestimonialItem[] = cmsData.map((item: any, idx: number) => ({
            id: item._id || item.id || `cms_${idx}`,
            name: item.clientName || item.name || "Verified Client",
            role: item.role || "Executive Leader",
            company: item.company || "Enterprise Client",
            category: item.category || "Enterprise SaaS",
            rating: item.rating || 5,
            review: item.description || item.content || item.review || "",
            avatarUrl: item.avatarUrl || item.image || "",
            order: item.order || idx + 1,
          }));
          setItems(mapped);
        }
      } catch {
        // Fallback to default
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === "All Reviews" ||
        item.category?.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.review.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  return (
    <>
      <SEO
        title="Client Testimonials & Verified Reviews | NexoraLab Technologies"
        description="Discover how NexoraLab Technologies delivers high-performance custom web, mobile, SaaS, and AI solutions with 99.4% client satisfaction worldwide."
        keywords={[
          "NexoraLab client reviews",
          "NexoraLab Technologies testimonials",
          "software engineering reviews",
          "client feedback",
          "software development ratings",
          "SaaS case studies",
        ]}
      />

      <div className="relative min-h-screen bg-transparent text-slate-100 overflow-hidden pt-36 sm:pt-40 md:pt-44 pb-24 selection:bg-[#00D2FF]/30 selection:text-white">
        {/* Subtle top radial spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[#0066FF]/[0.08] blur-[160px] pointer-events-none" />

        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 relative z-10 space-y-14 sm:space-y-18">
          {/* Header Section */}
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
              <span>Verified Client Reviews</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.4 }}
              className="text-3xl sm:text-5xl md:text-6xl font-bold text-white font-['Outfit'] tracking-[-0.03em] leading-[1.08]"
            >
              Trusted by visionary leaders{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                worldwide
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.4 }}
              className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal max-w-2xl mx-auto"
            >
              Genuine reviews and operational impact from founders, CTOs, and engineering leaders who scaled with NexoraLab Technologies.
            </motion.p>

            {/* Overall Rating Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="inline-flex flex-wrap items-center justify-center gap-3 rounded-xl border border-white/[0.09] bg-[#0a0f1d]/90 px-5 py-2.5 backdrop-blur-xl"
            >
              <div className="flex items-center gap-1 text-amber-400 text-base">
                {[...Array(5)].map((_, i) => (
                  <HiStar key={i} fill="currentColor" />
                ))}
              </div>
              <span className="text-sm font-bold text-white font-mono">4.9 / 5.0</span>
              <span className="text-slate-600">•</span>
              <span className="text-xs font-medium text-slate-300">120+ Verified Client Reviews</span>
            </motion.div>
          </div>

          {/* KPI Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
            {[
              { label: "Projects Delivered", value: "250+", icon: HiRocketLaunch, color: "text-[#00D2FF]" },
              { label: "Client Satisfaction", value: "99.4%", icon: HiCheckBadge, color: "text-emerald-400" },
              { label: "Global Reach", value: "18+ Countries", icon: HiGlobeAlt, color: "text-[#3B82F6]" },
              { label: "Uptime & SLA", value: "99.99%", icon: HiClock, color: "text-[#00D2FF]" },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 p-5 sm:p-6 backdrop-blur-xl text-center transition hover:border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <div className={`h-9 w-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-3 ${stat.color}`}>
                    <Icon size={18} />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] tracking-tight">{stat.value}</h3>
                  <p className="text-xs font-normal text-slate-400 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Search & Category Filter Controls */}
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {categoryFilters.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-white text-[#050814]"
                        : "bg-white/[0.02] hover:bg-white/[0.06] text-slate-400 hover:text-white border border-white/[0.08]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-72 shrink-0">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <HiMagnifyingGlass size={16} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reviews or clients..."
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0a0f1d] pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#00D2FF]/60 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Testimonials Grid */}
          {loading ? (
            <div className="py-20 text-center">
              <div className="mx-auto h-8 w-8 rounded-full border-2 border-[#00D2FF] border-t-transparent animate-spin" />
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-16 text-center rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 space-y-2">
              <HiChatBubbleBottomCenterText className="mx-auto text-3xl text-slate-500" />
              <p className="text-base font-semibold text-white">No reviews found matching your filter.</p>
              <p className="text-xs text-slate-400">Try selecting a different category or clearing your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              <AnimatePresence>
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 p-6 sm:p-7 backdrop-blur-xl flex flex-col justify-between h-full transition-all duration-200 hover:border-white/[0.18] hover:bg-[#0d1426] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] group relative overflow-hidden"
                  >
                    <div className="space-y-4">
                      {/* Rating & Verified Badge */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 text-amber-400 text-sm">
                          {[...Array(item.rating || 5)].map((_, i) => (
                            <HiStar key={i} fill="currentColor" />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#00D2FF] bg-white/[0.04] px-2.5 py-0.5 rounded-md border border-white/[0.08]">
                          <HiShieldCheck size={12} />
                          <span>Verified</span>
                        </span>
                      </div>

                      {/* Review Text */}
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                        "{item.review}"
                      </p>
                    </div>

                    {/* Client Identity Info */}
                    <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-3">
                      {item.avatarUrl ? (
                        <img
                          src={item.avatarUrl}
                          alt={item.name}
                          className="h-11 w-11 rounded-full object-cover border border-white/[0.15] shrink-0"
                        />
                      ) : (
                        <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#0066FF] to-[#00A3FF] flex items-center justify-center font-semibold text-white text-sm shrink-0">
                          {item.name ? item.name.charAt(0) : "C"}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold text-white font-['Outfit'] truncate group-hover:text-[#00D2FF] transition">
                          {item.name}
                        </h4>
                        <p className="text-[11px] font-medium text-[#00D2FF] truncate">
                          {item.role}
                        </p>
                        <p className="text-[10px] text-slate-500 truncate flex items-center gap-1">
                          <HiBuildingOffice2 className="shrink-0" />
                          <span>{item.company}</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* Bottom Discovery CTA Banner */}
          <div className="rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0c1428] to-[#070b16] p-8 sm:p-14 backdrop-blur-2xl text-center space-y-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <span className="inline-block text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF] bg-white/[0.03] px-3.5 py-1 rounded-full border border-white/[0.08]">
                Start Your Evolution
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white font-['Outfit'] tracking-[-0.02em]">
                Ready for World-Class Software Craftsmanship?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Connect with our principal architects to scope your architecture and receive a fixed-budget roadmap within 24 hours.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <Link
                  to="/meeting"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,102,255,0.5)] transition hover:brightness-110"
                >
                  <span>Schedule Engineering Discovery</span>
                  <HiArrowRight size={15} />
                </Link>
                <Link
                  to="/quote"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.07] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <span>Request Instant Quote</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TestimonialsPage;
