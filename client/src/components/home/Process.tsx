import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpotlightCard, Reveal } from "@/components/common/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    phase: "01",
    duration: "Week 1",
    title: "Discover & Scope",
    desc: "We align on business goals, core user journeys, technical risks, and a crisp milestone plan with realistic cost and timeline.",
    output: "PRD, Architecture Spec & Fixed Estimate",
    accent: "#00B8FF",
  },
  {
    phase: "02",
    duration: "Weeks 2–3",
    title: "Design & Prototype",
    desc: "Interactive Figma flows, component systems, and visual polish tested early — so you validate the exact experience before coding begins.",
    output: "Clickable Prototype & UI System",
    accent: "#0052FF",
  },
  {
    phase: "03",
    duration: "Weeks 4–8",
    title: "Build & Ship Weekly",
    desc: "Clean, reviewed sprints delivered to a live staging link every Friday. Zero black boxes, zero last-minute surprises.",
    output: "Live Staging Builds & Clean Git Repo",
    accent: "#3B47FF",
  },
  {
    phase: "04",
    duration: "Launch & Beyond",
    title: "Harden & Scale",
    desc: "Performance tuning, monitoring, security checks, and full handover — or stay on with a dedicated pod for continuous iteration.",
    output: "Production Deploy, Docs & SLA Support",
    accent: "#5B2EFF",
  },
];

const Process: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".process-progress-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "center 55%",
            scrub: 0.6,
          },
        }
      );

      gsap.from(".process-card", {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".process-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EEF4FF] py-20 lg:py-28 border-y border-[#D8E4FA] text-[#0A0F1F]"
    >
      <div className="absolute inset-0 nx-grid-light opacity-65 pointer-events-none" />
      <div
        className="nx-aurora-orb -top-28 right-1/4 h-[340px] w-[500px] opacity-[0.16]"
        style={{
          background:
            "radial-gradient(circle, #00B8FF 0%, #0052FF 48%, #5B2EFF 80%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-4">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
                03 / Delivery Model
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.08] font-['Space_Grotesk']">
                Predictable execution from sketch to{" "}
                <span className="gradient-text">production.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-[#334155] max-w-md leading-relaxed">
              Every engagement runs in transparent weekly cycles with direct
              access to engineers, clear deliverables, and live demos you can
              click through.
            </p>
          </div>
        </Reveal>

        {/* Scroll-Scrubbed Brand Ribbon Progress Track */}
        <div className="hidden lg:block h-[4px] w-full rounded-full bg-[#D8E4FA] overflow-hidden mb-10">
          <div
            className="process-progress-line h-full w-full origin-left rounded-full"
            style={{
              background:
                "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
            }}
          />
        </div>

        <div className="process-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {steps.map((s) => (
            <SpotlightCard
              key={s.phase}
              className="process-card flex flex-col justify-between rounded-2xl border border-[#D8E4FA] bg-white p-6 shadow-[0_12px_32px_-20px_rgba(0,82,255,0.18)] transition-all duration-300 hover:border-[#0052FF]/45 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-mono font-bold text-white shadow-sm"
                    style={{ backgroundColor: s.accent }}
                  >
                    {s.phase}
                  </span>
                  <span className="rounded-md border border-[#E2E8F0] bg-[#F6F8FC] px-2.5 py-1 text-[10.5px] font-mono font-semibold text-[#334155]">
                    {s.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0A0F1F] tracking-[-0.02em] font-['Space_Grotesk']">
                  {s.title}
                </h3>

                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {s.desc}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-[#EEF2F6]">
                <span className="block text-[10px] font-mono font-semibold uppercase tracking-[0.12em] text-[#0052FF]">
                  Deliverable
                </span>
                <span className="mt-1 block text-xs font-semibold text-[#0A0F1F]">
                  {s.output}
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
