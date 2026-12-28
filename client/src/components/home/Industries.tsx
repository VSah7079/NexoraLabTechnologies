import React from "react";
import { Link } from "react-router-dom";
import {
  HiBanknotes,
  HiHeart,
  HiShoppingCart,
  HiTruck,
  HiAcademicCap,
  HiCpuChip,
  HiArrowUpRight,
} from "react-icons/hi2";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";

const domains = [
  {
    icon: HiCpuChip,
    title: "B2B SaaS & AI",
    desc: "Multi-tenant dashboards, subscription billing, APIs, and embedded LLM workflows.",
    accent: "#0052FF",
  },
  {
    icon: HiShoppingCart,
    title: "E-Commerce & Retail",
    desc: "High-speed storefronts, multi-vendor marketplaces, inventory sync, and checkout optimization.",
    accent: "#00A8FF",
  },
  {
    icon: HiHeart,
    title: "HealthTech & Clinics",
    desc: "Video consultations, digital prescriptions, diagnostic booking, and secure patient records.",
    accent: "#5B2EFF",
  },
  {
    icon: HiTruck,
    title: "Logistics & Delivery",
    desc: "Live fleet tracking, route dispatching, dark-store picking apps, and SLA monitoring.",
    accent: "#0052FF",
  },
  {
    icon: HiBanknotes,
    title: "FinTech & Payments",
    desc: "Digital wallets, automated invoicing, reconciliation dashboards, and KYC onboarding.",
    accent: "#00A8FF",
  },
  {
    icon: HiAcademicCap,
    title: "EdTech & Talent",
    desc: "Cohort LMS platforms, live classrooms, assessments, and smart AI hiring tools.",
    accent: "#5B2EFF",
  },
];

const Industries: React.FC = () => {
  return (
    <section className="relative bg-[#F6F8FC] py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <Reveal className="lg:col-span-4 space-y-5 lg:sticky lg:top-28 lg:self-start">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
              05 / Domains
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.1] font-['Space_Grotesk']">
              Domain fluency across high-growth industries.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              We bring proven patterns for compliance, payment reconciliation,
              real-time updates, and mobile performance — cutting weeks of trial
              and error from your build.
            </p>
            <div className="pt-2">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052FF] hover:text-[#003FD1] group"
              >
                <span>Explore industry solutions</span>
                <HiArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {domains.map((d, idx) => {
              const Icon = d.icon;
              return (
                <Reveal key={d.title} delay={idx * 0.05} y={18}>
                  <SpotlightCard className="nx-card p-6 h-full flex flex-col justify-between gap-4 group">
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] transition-transform duration-300 group-hover:scale-110"
                        style={{ color: d.accent }}
                      >
                        <Icon className="text-xl" />
                      </div>
                      <span
                        className="h-2.5 w-2.5 rounded-[2px] transition-transform duration-300 group-hover:rotate-45"
                        style={{ backgroundColor: d.accent, opacity: 0.75 }}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk'] group-hover:text-[#0052FF] transition-colors">
                        {d.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                        {d.desc}
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;
