import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HiArrowRight,
  HiArrowUpRight,
  HiCheckCircle,
  HiSparkles,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";
import { useSiteContent } from "@/context/ContentContext";
import { MagneticButton } from "@/components/common/MotionPrimitives";
import {
  cloudSaasImg,
  mobileFintechImg,
  aiSolutionsImg,
} from "@/assets/images";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { target: 60, decimals: 0, suffix: "+", label: "Products Shipped", note: "Web, Mobile & SaaS" },
  { target: 98.6, decimals: 1, suffix: "%", label: "On-Time Delivery", note: "Sprint-tracked milestones" },
  { target: 4.9, decimals: 1, suffix: "/5", label: "Client Rating", note: "Across global founders" },
  { target: 100, decimals: 0, suffix: "%", label: "Code & IP Ownership", note: "Clean repo handover" },
];

const Hero: React.FC = () => {
  const { openQuoteModal } = useModal();
  const { getSection } = useSiteContent();
  const heroCms = getSection("Home Hero Banner");
  const hasCustomHeroTitle = Boolean(
    heroCms?.title &&
      heroCms.title.trim() &&
      !/^hero(\s+section)?(\s+banner)?$/i.test(heroCms.title.trim()) &&
      heroCms.title.trim().toLowerCase() !== "software built to ship fast and scale cleanly."
  );
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered hero entrance timeline (fromTo guarantees final opacity: 1)
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(".hero-pill", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 })
        .fromTo(
          ".hero-line",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.07 },
          "-=0.22"
        )
        .fromTo(".hero-sub", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, "-=0.3")
        .fromTo(".hero-cta", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, "-=0.25")
        .fromTo(
          ".hero-showcase",
          { y: 26, scale: 0.98, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.65 },
          "-=0.55"
        )
        .fromTo(
          ".hero-pixel",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: { amount: 0.25, from: "random" },
            ease: "back.out(1.8)",
          },
          "-=0.4"
        );

      // Gentle ScrollTrigger parallax scrub on showcase panel
      gsap.to(".hero-showcase-parallax", {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      // Live GSAP numeric count-up for stats strip
      gsap.utils.toArray<HTMLElement>(".hero-stat-num").forEach((el) => {
        const end = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const suffix = el.dataset.suffix || "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: end,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20 border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Editorial Copy */}
          <div className="lg:col-span-6 space-y-7">
            <div className="hero-pill inline-flex items-center gap-2.5 rounded-full nx-glass-pill px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span className="text-[11.5px] font-semibold text-[#0A0F1F]">
                {heroCms?.subtitle || "Booking Q1 & Q2 builds"}
              </span>
              <span className="text-[#CBD5E1]">|</span>
              <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#0052FF]">
                {heroCms?.badge || "Product Studio"}
              </span>
            </div>

            <h1 className="text-[32px] sm:text-[50px] lg:text-[62px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.06] sm:leading-[1.03] font-['Space_Grotesk']">
              {hasCustomHeroTitle ? (
                <span className="block">{heroCms?.title}</span>
              ) : (
                <>
                  <span className="hero-line block overflow-hidden">
                    Software built to
                  </span>
                  <span className="hero-line block overflow-hidden">
                    <span className="nx-shimmer-text">ship fast</span> and
                  </span>
                  <span className="hero-line block overflow-hidden">
                    scale cleanly.
                  </span>
                </>
              )}
            </h1>

            <p className="hero-sub text-base sm:text-[17.5px] text-[#475569] leading-[1.65] max-w-xl">
              {heroCms?.description ||
                "NexoraLab Technologies builds custom web platforms, mobile apps, and AI automation — and drives real revenue with Google & Meta Ads, SEO, branding, and social media growth."}
            </p>

            <div className="hero-cta flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <MagneticButton strength={0.2}>
                <button
                  onClick={openQuoteModal}
                  className="nx-btn-primary w-full sm:w-auto px-7 py-3.5 text-[14.5px]"
                >
                  <span>{heroCms?.ctaText || "Start Your Project"}</span>
                  <HiArrowRight className="text-base" />
                </button>
              </MagneticButton>

              <Link
                to="/portfolio"
                className="nx-btn-secondary px-7 py-3.5 text-[14.5px]"
              >
                <span>Explore Selected Work</span>
                <HiArrowUpRight className="text-sm text-[#64748B]" />
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[12.5px] font-medium text-[#475569]"
            >
              {[
                "NDA-protected discovery",
                "Weekly live product demos",
                "Transparent fixed or sprint pricing",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <HiCheckCircle className="text-[#0052FF] text-base shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Architectural Product Showcase Stack */}
          <div className="lg:col-span-6 relative hero-showcase">
            <div className="hero-showcase-parallax relative">
              {/* Dissolving pixel accent cluster echoing NexoraIcon.png */}
              <div
                className="hidden sm:grid grid-cols-4 gap-1.5 absolute -top-5 -right-3 z-20"
                aria-hidden="true"
              >
                {[0, 0, 1, 2, 0, 1, 3, 0, 2, 0, 0, 1].map((v, i) => (
                  <span
                    key={i}
                    className={`h-3.5 w-3.5 rounded-[3px] ${
                      v > 0 ? "hero-pixel nx-pixel-float" : ""
                    }`}
                    style={{
                      backgroundColor:
                        v === 1
                          ? "#00B8FF"
                          : v === 2
                          ? "#0052FF"
                          : v === 3
                          ? "#5B2EFF"
                          : "transparent",
                      animationDelay: `${i * 0.22}s`,
                      boxShadow:
                        v > 0 ? "0 6px 14px -4px rgba(0, 82, 255, 0.4)" : "none",
                    }}
                  />
                ))}
              </div>

              <div className="relative rounded-3xl border border-[#E2E8F0] bg-[#F6F8FC]/90 backdrop-blur-sm p-3.5 sm:p-4 shadow-[0_32px_70px_-26px_rgba(0,82,255,0.22)]">
                {/* Primary Browser Frame */}
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-[#EEF2F6] bg-[#FAFCFF] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/70" />
                    </div>
                    <span className="text-[10.5px] font-mono text-[#64748B]">
                      nexoralab.studio / flagship-release
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-[#059669]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      LIVE
                    </span>
                  </div>

                  <div className="relative h-56 sm:h-64 overflow-hidden bg-[#0A0F1F] group">
                    <img
                      src={cloudSaasImg}
                      alt="Enterprise SaaS platform engineered by NexoraLab"
                      className="h-full w-full object-cover opacity-95 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B18]/85 via-[#070B18]/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1 rounded-md bg-white/15 backdrop-blur-md px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.1em] text-white border border-white/20">
                          SaaS Platform
                        </span>
                        <p className="mt-1.5 text-sm sm:text-base font-bold text-white font-['Space_Grotesk']">
                          Multi-Tenant Operations &amp; Analytics Suite
                        </p>
                      </div>
                      <span className="hidden sm:inline-flex shrink-0 rounded-lg bg-[#0052FF] px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                        99.98% Uptime
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Bottom 2 compact product previews */}
                <div className="mt-3.5 grid grid-cols-2 gap-3.5">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  >
                    <Link
                      to="/portfolio"
                      className="group block overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all hover:border-[#0052FF]/45 hover:shadow-[0_14px_30px_-14px_rgba(0,82,255,0.25)]"
                    >
                      <div className="relative h-28 overflow-hidden bg-[#0A0F1F]">
                        <img
                          src={mobileFintechImg}
                          alt="Fintech mobile app UI"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3">
                        <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#0052FF]">
                          iOS &amp; Android
                        </p>
                        <p className="mt-0.5 text-xs sm:text-[13px] font-bold text-[#0A0F1F] truncate">
                          PayFlow Mobile Wallet
                        </p>
                      </div>
                    </Link>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  >
                    <Link
                      to="/resume-analyzer"
                      className="group block overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all hover:border-[#5B2EFF]/45 hover:shadow-[0_14px_30px_-14px_rgba(91,46,255,0.25)]"
                    >
                      <div className="relative h-28 overflow-hidden bg-[#0A0F1F]">
                        <img
                          src={aiSolutionsImg}
                          alt="AI talent intelligence system"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3">
                        <p className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.1em] text-[#5B2EFF]">
                          <HiSparkles className="text-[11px]" />
                          AI Engine
                        </p>
                        <p className="mt-0.5 text-xs sm:text-[13px] font-bold text-[#0A0F1F] truncate">
                          Smart ATS &amp; Hiring Suite
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Hairline Metrics Strip with GSAP Counters */}
        <div className="mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 border-t border-[#E2E8F0] pt-8 gap-y-6 gap-x-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div
                className="hero-stat-num text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-[#0A0F1F] font-['Space_Grotesk'] tabular-nums"
                data-target={stat.target}
                data-decimals={stat.decimals}
                data-suffix={stat.suffix}
              >
                {stat.target}
                {stat.suffix}
              </div>
              <div className="mt-1 text-[13px] font-semibold text-[#0052FF]">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-[#64748B]">{stat.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
