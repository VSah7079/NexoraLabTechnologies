import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HiArrowRight, HiCalendar } from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";
import { useSiteContent } from "@/context/ContentContext";
import { MagneticButton, Reveal } from "@/components/common/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const ContactCTA: React.FC = () => {
  const { openQuoteModal } = useModal();
  const { getSection } = useSiteContent();
  const ctaCms = getSection("CTA Banners");
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".cta-orb", {
        x: -36,
        y: 18,
        ease: "none",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div
            ref={cardRef}
            className="relative overflow-hidden rounded-3xl px-7 py-14 sm:px-14 sm:py-16 lg:px-16 lg:py-20 text-white shadow-[0_28px_64px_-22px_rgba(0,82,255,0.42)]"
            style={{
              background:
                "linear-gradient(125deg, #0095E8 0%, #0052FF 48%, #5B2EFF 100%)",
            }}
          >
            <div
              className="cta-orb pointer-events-none absolute -top-24 -right-16 h-[360px] w-[360px] rounded-full opacity-35 blur-3xl bg-white"
            />
            <div className="pointer-events-none absolute inset-0 nx-grid-dark opacity-25" />

            {/* Geometric floating dissolving pixel cluster */}
            <div
              className="pointer-events-none hidden md:grid grid-cols-4 gap-2 absolute bottom-8 right-10 opacity-75"
              aria-hidden="true"
            >
              {[0, 0, 1, 2, 0, 1, 2, 0, 2, 0, 0, 1, 0, 2, 1, 0].map((v, i) => (
                <span
                  key={i}
                  className={`h-3.5 w-3.5 rounded-[3px] ${
                    v > 0 ? "nx-pixel-float" : ""
                  }`}
                  style={{
                    backgroundColor:
                      v === 1
                        ? "rgba(255,255,255,0.9)"
                        : v === 2
                        ? "rgba(255,255,255,0.42)"
                        : "transparent",
                    animationDelay: `${i * 0.25}s`,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-white/90">
                <span className="h-2 w-2 rounded-[2px] bg-white" />
                {ctaCms?.badge || "Let's build together"}
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] leading-[1.07] font-['Space_Grotesk'] text-white">
                {ctaCms?.title || "Have a product idea or a redesign in mind?"}
              </h2>

              <p className="text-base sm:text-[17px] text-white/90 leading-relaxed max-w-xl">
                {ctaCms?.description ||
                  "Share your goals and we'll send back a clear technical approach, realistic timeline, and transparent cost breakdown within 24 hours."}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <MagneticButton strength={0.2}>
                  <button
                    onClick={openQuoteModal}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#0052FF] transition-all hover:bg-[#F5F8FF] active:scale-[0.98] cursor-pointer shadow-lg"
                  >
                    <span>{ctaCms?.ctaText || "Request Free Estimate"}</span>
                    <HiArrowRight className="text-base" />
                  </button>
                </MagneticButton>

                <Link
                  to={ctaCms?.secondaryCtaLink || "/meeting"}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/15 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/25"
                >
                  <HiCalendar className="text-base" />
                  <span>{ctaCms?.secondaryCtaText || "Book a Discovery Call"}</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactCTA;
