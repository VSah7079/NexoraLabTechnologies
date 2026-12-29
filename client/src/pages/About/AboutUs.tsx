import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight, HiArrowUpRight } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import { aboutTechImg, cloudSaasImg } from "@/assets/images";

const values = [
  {
    num: "01",
    title: "Clarity over buzzwords",
    desc: "We explain architectural trade-offs in plain language so founders and product leads always make confident decisions.",
  },
  {
    num: "02",
    title: "Quality that survives scale",
    desc: "Clean TypeScript, predictable APIs, automated checks, and sensible cloud infrastructure built for real traffic — not demo videos.",
  },
  {
    num: "03",
    title: "Speed without shortcuts",
    desc: "Weekly live demos and tightly scoped sprints keep momentum high without accruing messy technical debt.",
  },
  {
    num: "04",
    title: "Direct partnership",
    desc: "No account-manager telephone game. You collaborate directly with the engineers and designers shipping your product.",
  },
];

const milestones = [
  { label: "Products & Platforms", value: "60+" },
  { label: "Client Satisfaction", value: "4.9/5" },
  { label: "Avg. Kickoff Time", value: "3–5 Days" },
  { label: "Code & IP Ownership", value: "100%" },
];

const AboutUs: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="About NexoraLab Technologies — Engineering & AI Product Studio"
        description="Meet NexoraLab Technologies: an independent software engineering and AI product studio headquartered in Siwan, Bihar, India, serving ambitious teams worldwide."
      />

      {/* Hero */}
      <section className="pb-16 lg:pb-24 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
                About NexoraLab
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.08] sm:leading-[1.05] font-['Space_Grotesk']">
                Independent engineers crafting software that{" "}
                <span className="gradient-text">actually performs.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
                Founded by Vikram Sah in Siwan, Bihar, NexoraLab Technologies
                helps startups, SMEs, and growing enterprises replace fragile
                tools and dated websites with fast, maintainable digital
                products built on modern standards.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {milestones.map((m) => (
                <div key={m.label} className="nx-card p-5">
                  <div className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#64748B]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-8 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#0A0F1F]">
              <img
                src={aboutTechImg}
                alt="NexoraLab engineering team workspace"
                className="h-72 sm:h-96 w-full object-cover"
              />
            </div>
            <div className="md:col-span-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#0A0F1F]">
              <img
                src={cloudSaasImg}
                alt="Cloud and SaaS architecture showcase"
                className="h-72 sm:h-96 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="bg-[#F6F8FC] py-20 lg:py-28 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4 mb-14">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
              How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] tracking-[-0.035em] font-['Space_Grotesk']">
              Four principles behind every release.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.num} className="nx-card p-7 space-y-3">
                <span className="text-xs font-mono font-semibold text-[#0052FF]">
                  {v.num}
                </span>
                <h3 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                  {v.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
              Want to see how we can help your roadmap?
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Start with a candid 20-minute scoping call — zero sales pressure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={openQuoteModal} className="nx-btn-primary">
              <span>Start a Project</span>
              <HiArrowRight className="text-sm" />
            </button>
            <Link to="/portfolio" className="nx-btn-secondary">
              <span>See Our Work</span>
              <HiArrowUpRight className="text-sm" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
