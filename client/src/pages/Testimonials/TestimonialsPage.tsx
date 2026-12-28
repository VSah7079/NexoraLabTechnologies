import React from "react";
import { HiStar, HiArrowRight } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";

const allReviews = [
  {
    quote:
      "NexoraLab rebuilt our customer portal and billing workflow in seven weeks. Every Friday we clicked through real working code — zero fluff, zero missed milestones.",
    name: "Arjun Mehta",
    role: "Co-founder, MarketLoop Retail",
    project: "Multi-Vendor Marketplace",
    initials: "AM",
    accent: "#0052FF",
  },
  {
    quote:
      "Their engineers questioned weak assumptions early and saved us months of rework. The final mobile app feels crisp, fast, and easy for our clinics to run daily.",
    name: "Dr. Sneha Verma",
    role: "Director, CareBridge Health",
    project: "Telehealth Video App",
    initials: "SV",
    accent: "#5B2EFF",
  },
  {
    quote:
      "We brought them in for an urgent SaaS MVP and ended up keeping them as our product engineering partner. Clear communication and clean TypeScript throughout.",
    name: "Rohan Kulkarni",
    role: "CTO, SwiftFleet Logistics",
    project: "Fleet Dispatch Console",
    initials: "RK",
    accent: "#00A8FF",
  },
  {
    quote:
      "Our old website felt generic and outdated. The redesign lifted inbound inquiries noticeably within the first month and loads dramatically faster on mobile.",
    name: "Priya Nair",
    role: "Head of Growth, BrightPath Academy",
    project: "Cohort LMS & Web Redesign",
    initials: "PN",
    accent: "#0052FF",
  },
  {
    quote:
      "Honest pricing, sharp UI judgment, and zero disappearing act after launch. Rare to find an agency that treats a client repo with this much care.",
    name: "Karan Bhatia",
    role: "Founder, PayFlow Finance",
    project: "Merchant Settlement App",
    initials: "KB",
    accent: "#5B2EFF",
  },
  {
    quote:
      "They turned a pile of spreadsheets into one clean internal console our operations staff actually enjoys opening every morning.",
    name: "Neha Singh",
    role: "Operations Lead, Northstar Supply",
    project: "Custom ERP & Workflow Tool",
    initials: "NS",
    accent: "#00A8FF",
  },
];

const TestimonialsPage: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Client Reviews & Testimonials — NexoraLab Technologies"
        description="Verified feedback from founders, CTOs, and operators who shipped software products with NexoraLab Technologies."
      />

      <section className="pb-14 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
              Client Voices
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.06] font-['Space_Grotesk']">
              What founders say after{" "}
              <span className="nx-shimmer-text">shipping with us.</span>
            </h1>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F6F8FC] px-6 py-4">
            <div className="text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              4.9/5
            </div>
            <div>
              <div className="flex text-[#F59E0B]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <HiStar key={i} className="text-sm" />
                ))}
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">Average partner rating</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FC] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allReviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.05} y={16}>
              <SpotlightCard className="nx-card p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex gap-1 text-[#F59E0B]">
                      {Array.from({ length: 5 }).map((_, k) => (
                        <HiStar key={k} className="text-base" />
                      ))}
                    </div>
                    <span className="text-[10.5px] font-mono text-[#64748B]">
                      {r.project}
                    </span>
                  </div>
                  <blockquote className="text-[15px] text-[#0A0F1F] leading-[1.7]">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-7 pt-5 border-t border-[#EEF2F6] flex items-center gap-3.5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white font-['Space_Grotesk']"
                    style={{ backgroundColor: r.accent }}
                  >
                    {r.initials}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0A0F1F]">{r.name}</div>
                    <div className="text-xs text-[#64748B]">{r.role}</div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 text-center">
        <div className="mx-auto max-w-xl px-4 space-y-5">
          <h2 className="text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
            Ready to build your next release?
          </h2>
          <button onClick={openQuoteModal} className="nx-btn-primary px-7">
            <span>Start a Project</span>
            <HiArrowRight className="text-sm" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;
