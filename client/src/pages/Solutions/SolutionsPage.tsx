import React from "react";
import { Link } from "react-router-dom";
import {
  HiCpuChip,
  HiShoppingCart,
  HiHeart,
  HiTruck,
  HiBanknotes,
  HiAcademicCap,
  HiArrowRight,
  HiCheckCircle,
} from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { useModal } from "@/context/ModalContext";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";

const solutions = [
  {
    icon: HiCpuChip,
    num: "01",
    title: "AI Smart Hiring & ATS Suite",
    desc: "Automate screening, resume scoring, skill-gap mapping, and first-round candidate assessments with measurable accuracy.",
    outcomes: ["70% faster shortlisting", "Structured JSON scoring", "Candidate self-service portal"],
    accent: "#5B2EFF",
    cta: "/resume-analyzer",
    ctaLabel: "Launch AI Tools",
  },
  {
    icon: HiTruck,
    num: "02",
    title: "On-Demand Delivery & Logistics",
    desc: "End-to-end ordering, live driver tracking, route batching, and split settlements for hyperlocal and intra-city fleets.",
    outcomes: ["Real-time rider GPS", "Automated SLA alerts", "Vendor & customer apps"],
    accent: "#0052FF",
  },
  {
    icon: HiHeart,
    num: "03",
    title: "Telehealth & Digital Clinic Systems",
    desc: "Secure video consultations, digital records, lab diagnostic scheduling, and instant PDF prescriptions.",
    outcomes: ["HD WebRTC video calls", "Slot & token queues", "Clinic billing automation"],
    accent: "#00A8FF",
  },
  {
    icon: HiShoppingCart,
    num: "04",
    title: "Multi-Vendor E-Commerce",
    desc: "Fast storefronts, seller dashboards, automated payouts, GST invoicing, and mobile-first checkout flows.",
    outcomes: ["Sub-second page speed", "Vendor commission engine", "UPI & card support"],
    accent: "#0052FF",
  },
  {
    icon: HiBanknotes,
    num: "05",
    title: "FinTech Wallets & Invoicing",
    desc: "Ledger-safe merchant wallets, reconciliation dashboards, subscription billing, and automated payment reminders.",
    outcomes: ["Audit-ready ledgers", "Razorpay / Stripe sync", "Real-time payout views"],
    accent: "#5B2EFF",
  },
  {
    icon: HiAcademicCap,
    num: "06",
    title: "Custom CRM, ERP & EdTech Portals",
    desc: "Replace messy spreadsheets with unified pipelines, role-based dashboards, learning tracks, and automated reporting.",
    outcomes: ["Granular RBAC security", "Zero-license lock-in", "Live analytics dashboards"],
    accent: "#00A8FF",
  },
];

const SolutionsPage: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Industry Solutions — NexoraLab Technologies"
        description="Tailored software architectures and digital transformation systems for SaaS, AI hiring, healthcare, logistics, fintech, commerce, and education."
      />

      <section className="pb-14 lg:pb-20 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5 lg:ml-auto lg:mr-auto lg:max-w-[1320px]">
          <div className="max-w-3xl space-y-5">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
              Solutions Blueprint
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.08] sm:leading-[1.05] font-['Space_Grotesk']">
              Proven systems built around{" "}
              <span className="nx-shimmer-text">your industry.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
              Instead of reinventing common workflows from zero, we adapt clean,
              battle-tested technical architectures to your exact business rules.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FC] py-16 lg:py-24 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.num} delay={idx * 0.05} y={18}>
                <SpotlightCard className="nx-card p-7 h-full flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC]"
                        style={{ color: s.accent }}
                      >
                        <Icon className="text-xl" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#94A3B8]">
                        {s.num}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      {s.title}
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {s.desc}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {s.outcomes.map((o) => (
                        <li key={o} className="flex items-center gap-2 text-xs font-medium text-[#0A0F1F]">
                          <HiCheckCircle className="text-[#0052FF] shrink-0 text-sm" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#EEF2F6]">
                    {s.cta ? (
                      <Link to={s.cta} className="nx-btn-primary w-full py-2.5 text-xs">
                        <span>{s.ctaLabel}</span>
                        <HiArrowRight className="text-xs" />
                      </Link>
                    ) : (
                      <button onClick={openQuoteModal} className="nx-btn-secondary w-full py-2.5 text-xs">
                        <span>Discuss This Solution</span>
                        <HiArrowRight className="text-xs" />
                      </button>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Have a unique workflow outside these verticals?
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#475569]">
              We architect custom software for niche operations every week.
            </p>
          </div>
          <button onClick={openQuoteModal} className="nx-btn-primary px-7">
            <span>Request Architecture Call</span>
            <HiArrowRight className="text-sm" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default SolutionsPage;
