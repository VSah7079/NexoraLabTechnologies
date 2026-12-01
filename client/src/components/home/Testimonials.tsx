import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import {
  HiArrowRight,
  HiStar,
  HiCheck,
  HiRocketLaunch,
  HiUserGroup,
  HiCheckBadge,
  HiGlobeAlt,
  HiShieldCheck,
} from "react-icons/hi2";
import { contentService } from "@/services/content.service";

import "swiper/css";
import "swiper/css/pagination";

const defaultTestimonials = [
  {
    id: "t1",
    name: "Rahul Sharma",
    company: "TechNova Pvt. Ltd.",
    role: "CEO & Founder",
    image: "/testimonials/client-1.webp",
    rating: 5,
    review:
      "NexoraLab Technologies delivered an outstanding enterprise ERP solution that completely transformed our operations and accelerated workflow by 400%.",
  },
  {
    id: "t2",
    name: "Priya Verma",
    company: "EduSmart Platforms",
    role: "Product Director",
    image: "/testimonials/client-2.webp",
    rating: 5,
    review:
      "World-class engineering team! The UI/UX redesign gave our EdTech app an ultra-premium feel with flawless sub-second loading performance.",
  },
  {
    id: "t3",
    name: "Amit Singh",
    company: "HealthCare Plus",
    role: "Managing Director",
    image: "/testimonials/client-3.webp",
    rating: 5,
    review:
      "The HIPAA-compliant hospital management & analytics suite exceeded all our expectations. Highly recommended for critical enterprise software.",
  },
  {
    id: "t4",
    name: "Sneha Patel",
    company: "Retail Hub Global",
    role: "CTO",
    image: "/testimonials/client-4.webp",
    rating: 5,
    review:
      "Remarkable support, scalable microservice architecture, and unmatched software craft. They became our dedicated long-term technology backbone.",
  },
];

const metricCards = [
  { value: "250+", label: "Projects Delivered", icon: HiRocketLaunch },
  { value: "120+", label: "Happy Clients", icon: HiUserGroup },
  { value: "99%", label: "Client Satisfaction", icon: HiCheckBadge },
  { value: "18+", label: "Countries Served", icon: HiGlobeAlt },
];

const trustHighlights = [
  { icon: HiStar, label: "5.0 Rating Across 120+ Reviews" },
  { icon: HiUserGroup, label: "Dedicated Agile Scrum Teams" },
  { icon: HiRocketLaunch, label: "Rapid 2-4 Week MVP Delivery" },
  { icon: HiShieldCheck, label: "Post-Launch Warranty & Support" },
];

const Testimonials = () => {
  const [items, setItems] = useState(defaultTestimonials);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const cmsItems = await contentService.getContent("testimonials");
        if (cmsItems && cmsItems.length > 0) {
          const mapped = cmsItems.map((item: any, idx: number) => ({
            id: item._id || item.id || `cms_t_${idx}`,
            name: item.clientName || item.name || "Verified Client",
            company: item.company || "Enterprise Client",
            role: item.role || "Executive",
            image:
              item.avatarUrl ||
              item.image ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                item.clientName || "Client"
              )}&background=0066FF&color=fff&size=64&bold=true`,
            rating: item.rating || 5,
            review: item.description || item.content || item.review || "",
          }));
          setItems(mapped);
        }
      } catch {
        // Fallback to defaultTestimonials
      }
    };
    fetchReviews();
  }, []);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-transparent py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
            <span>Client Testimonials &amp; Reputation</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12] tracking-[-0.03em] font-['Outfit']"
          >
            Trusted by high-growth{" "}
            <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
              global brands
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14, duration: 0.45 }}
            className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-slate-400 leading-relaxed font-normal"
          >
            Discover why industry leaders, tech scaleups, and enterprises partner with NexoraLab Technologies for their mission-critical platforms.
          </motion.p>
        </div>

        {/* Testimonial Slider */}
        <div className="mt-12 md:mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            speed={900}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              640: { slidesPerView: 1.2 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2.2 },
              1280: { slidesPerView: 3 },
            }}
            className="!pb-12 [&_.swiper-wrapper]:items-stretch"
          >
            {items.map((item) => (
              <SwiperSlide key={item.id} className="!h-auto flex">
                <div className="group relative w-full h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 p-6 md:p-7 backdrop-blur-xl transition-all duration-200 hover:border-white/[0.16] hover:bg-[#0d1426] flex flex-col justify-between text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div className="relative z-10 flex-1">
                    {/* Rating Stars */}
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: item.rating }).map((_, index) => (
                        <HiStar
                          key={index}
                          className="text-amber-400 text-base"
                          fill="currentColor"
                        />
                      ))}
                    </div>

                    {/* Review */}
                    <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed font-normal">
                      "{item.review}"
                    </p>
                  </div>

                  <div className="relative z-10 mt-auto pt-5">
                    <div className="mb-5 h-px bg-white/[0.06]" />

                    {/* Client Info */}
                    <div className="flex items-center gap-3.5">
                      <div className="relative shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-12 rounded-full border border-white/[0.15] object-cover"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              item.name
                            )}&background=0066FF&color=fff&size=64&bold=true`;
                          }}
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center">
                          <HiCheck className="text-[9px] text-emerald-400" />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-semibold text-white truncate font-['Outfit']">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#00D2FF] font-medium truncate">
                          {item.role}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">{item.company}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch"
        >
          {metricCards.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center h-full rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/80 backdrop-blur-xl p-5 md:p-6 text-center transition-all duration-200 hover:border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#00D2FF] mb-3">
                  <Icon className="text-base" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white font-['Outfit'] tracking-tight">
                  {item.value}
                </h3>
                <p className="mt-1 text-xs md:text-sm text-slate-400 font-normal">
                  {item.label}
                </p>
              </div>
            );
          })}
        </motion.div>

        {/* Why Clients Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 lg:mt-20 grid gap-10 md:gap-12 lg:grid-cols-2 items-center"
        >
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D2FF]" />
              <span>Why Clients Choose Us</span>
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white leading-[1.14] tracking-[-0.02em] font-['Outfit']">
              Building long-term{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                trusted partnerships
              </span>
            </h2>
            <p className="mt-4 text-sm md:text-base text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
              Our engineering philosophy centers on rock-solid security, sub-second latency, and clean architectures that scale effortlessly as your business grows.
            </p>

            <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch text-left">
              {[
                "Transparent Communication",
                "On-Time Milestone Delivery",
                "Enterprise Security & HIPAA",
                "Modern Cloud Tech Stack",
                "24/7 Dedicated Support",
                "Direct Architect Access",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 h-full rounded-xl border border-white/[0.08] bg-[#0a0f1d]/80 p-3.5 transition-all duration-200 hover:border-white/[0.16]"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0066FF]/15 border border-[#0066FF]/30 text-[#00D2FF]">
                    <HiCheck className="text-sm" />
                  </div>
                  <span className="text-xs md:text-sm text-slate-200 font-medium leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
            {trustHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center h-full min-h-[150px] sm:min-h-[172px] rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 backdrop-blur-xl p-5 sm:p-6 text-center transition-all duration-200 hover:border-white/[0.16] hover:bg-[#0d1426] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#00D2FF]">
                    <Icon className="text-xl" />
                  </div>
                  <h3 className="mt-3.5 text-xs sm:text-sm md:text-base font-semibold text-white leading-snug font-['Outfit']">
                    {item.label}
                  </h3>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mt-14 md:mt-16 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0f1d]/90 p-7 sm:p-10 md:p-12 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] text-center"
        >
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D2FF]">
              Client Success Stories
            </span>

            <h2 className="mt-4 text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight font-['Outfit'] tracking-[-0.02em]">
              Your vision,{" "}
              <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                engineered to scale
              </span>
            </h2>

            <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-slate-400 leading-relaxed font-normal">
              Join forward-thinking enterprises that partner with NexoraLab Technologies to ship reliable software systems.
            </p>

            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00A3FF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(0,102,255,0.45)] transition hover:brightness-110 active:scale-[0.98]"
              >
                <span>Start Your Project</span>
                <HiArrowRight className="text-base" />
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/[0.2] hover:bg-white/[0.07] hover:text-white"
              >
                <span>Explore Portfolio</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
