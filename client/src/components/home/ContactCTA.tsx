import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HiArrowRight, HiCalendar } from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";
import { MagneticButton, Reveal } from "@/components/common/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const ContactCTA: React.FC = () => {
  const { openQuoteModal } = useModal();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".cta-orb", {
        x: -40,
        y: 20,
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
          {/* Animated CSS Houdini conic-gradient border beam */}
          <div ref={cardRef} className="nx-border-beam shadow-[0_32px_70px_-24px_rgba(0,82,255,0.35)]">
            <div className="relative overflow-hidden rounded-[22.5px] bg-[#070B18] px-7 py-14 sm:px-14 sm:py-16 lg:px-16 lg:py-20 text-white">
              {/* Scrubbed logo-derived diagonal ribbon gradient glow */}
              <div
                className="cta-orb pointer-events-none absolute -top-28 -right-20 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, #00B8FF 0%, #0052FF 45%, #5B2EFF 80%, transparent 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-0 nx-grid-dark opacity-35" />

              {/* Geometric floating dissolving pixel cluster */}
              <div
                className="pointer-events-none hidden md:grid grid-cols-4 gap-2 absolute bottom-8 right-10 opacity-80"
                aria-hidden="true"
              >
                {[0, 0, 1, 2, 0, 1, 3, 0, 2, 0, 0, 1, 0, 2, 1, 0].map((v, i) => (
                  <span
                    key={i}
                    className={`h-3.5 w-3.5 rounded-[3px] ${
                      v > 0 ? "nx-pixel-float" : ""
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
                      animationDelay: `${i * 0.25}s`,
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10 max-w-2xl space-y-6">
                <span className="nx-eyebrow-dark">
                  <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
                  Let&apos;s build together
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] leading-[1.07] font-['Space_Grotesk']">
                  Have a product idea or a redesign in mind?
                </h2>

                <p className="text-base sm:text-[17px] text-slate-300 leading-relaxed max-w-xl">
                  Share your goals and we&apos;ll send back a clear technical
                  approach, realistic timeline, and transparent cost breakdown
                  within 24 hours.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <MagneticButton strength={0.2}>
                    <button
                      onClick={openQuoteModal}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#070B18] transition-all hover:bg-slate-100 active:scale-[0.98] cursor-pointer shadow-lg"
                    >
                      <span>Request Free Estimate</span>
                      <HiArrowRight className="text-base" />
                    </button>
                  </MagneticButton>

                  <Link
                    to="/meeting"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/[0.14]"
                  >
                    <HiCalendar className="text-base text-[#38C9FF]" />
                    <span>Book a Discovery Call</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactCTA;
