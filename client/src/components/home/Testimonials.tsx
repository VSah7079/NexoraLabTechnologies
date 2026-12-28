import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiStar, HiArrowUpRight } from "react-icons/hi2";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";
import { contentService } from "@/services/content.service";

const defaultReviews = [
  {
    quote:
      "NexoraLab rebuilt our customer portal and billing workflow in seven weeks. Every Friday we clicked through real working code — zero fluff, zero missed milestones.",
    name: "Arjun Mehta",
    role: "Co-founder, MarketLoop Retail",
    initials: "AM",
    accent: "#0052FF",
  },
  {
    quote:
      "Their engineers questioned weak assumptions early and saved us months of rework. The final mobile app feels crisp, fast, and easy for our clinics to run daily.",
    name: "Dr. Sneha Verma",
    role: "Director, CareBridge Health",
    initials: "SV",
    accent: "#5B2EFF",
  },
  {
    quote:
      "We brought them in for an urgent SaaS MVP and ended up keeping them as our product engineering partner. Clear communication and clean TypeScript throughout.",
    name: "Rohan Kulkarni",
    role: "CTO, SwiftFleet Logistics",
    initials: "RK",
    accent: "#00A8FF",
  },
];

interface CmsReview {
  title?: string;
  subtitle?: string;
  description?: string;
  isActive?: boolean;
}

const accents = ["#0052FF", "#5B2EFF", "#00A8FF"];

const Testimonials: React.FC = () => {
  const [reviews, setReviews] = useState(defaultReviews);

  useEffect(() => {
    let active = true;
    contentService.getContent("testimonials").then((items: CmsReview[]) => {
      if (!active || !items.length) return;
      const mapped = items
        .filter((i) => i.isActive !== false && i.title && i.description)
        .slice(0, 3)
        .map((i, idx) => ({
          quote: i.description || "",
          name: i.title || "Verified Client",
          role: i.subtitle || "Partner",
          initials: (i.title || "VC")
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
          accent: accents[idx % accents.length],
        }));
      if (mapped.length >= 2) setReviews(mapped);
    });
    return () => {
      active = false;
    };
  }, []);
  return (
    <section className="relative bg-[#F6F8FC] py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-4">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
                07 / Client Voices
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.08] font-['Space_Grotesk']">
                Trusted by founders and teams who value clarity.
              </h2>
            </div>

            <Link
              to="/testimonials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052FF] hover:text-[#003FD1] self-start md:self-auto"
            >
              <span>Read all reviews</span>
              <HiArrowUpRight className="text-sm" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, idx) => (
            <Reveal key={r.name} delay={idx * 0.08} y={20}>
              <SpotlightCard className="nx-card p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-[#F59E0B] mb-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <HiStar key={i} className="text-base" />
                    ))}
                  </div>
                  <blockquote className="text-[15px] text-[#0A0F1F] leading-[1.7]">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-7 pt-5 border-t border-[#EEF2F6] flex items-center gap-3.5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white font-['Space_Grotesk'] shadow-sm"
                    style={{ backgroundColor: r.accent }}
                  >
                    {r.initials}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0A0F1F]">
                      {r.name}
                    </div>
                    <div className="text-xs text-[#64748B]">{r.role}</div>
                  </div>
                </figcaption>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
