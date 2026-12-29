import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import Pricing from "@/components/home/Pricing";
import FAQ from "@/components/home/FAQ";
import { useModal } from "@/context/ModalContext";

const PricingPage: React.FC = () => {
  const { openQuoteModal } = useModal();

  return (
    <div className="pt-28 sm:pt-32">
      <SEO
        title="Pricing & Retainers — Software, Apps, AI & Digital Marketing | NexoraLab"
        description="Transparent starting packages for business websites, SaaS MVPs, mobile apps, Google & Meta Ads, SEO, hosting AMC, and dedicated pods."
      />

      <section className="pb-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5 lg:ml-auto lg:mr-auto lg:max-w-[1320px]">
          <div className="max-w-3xl space-y-4">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
              Pricing &amp; Plans
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.08] sm:leading-[1.05] font-['Space_Grotesk']">
              Honest pricing designed to{" "}
              <span className="nx-shimmer-text">scale with you.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-[1.7] max-w-2xl">
              Switch between Web/App Builds, Digital Marketing &amp; Ads, and
              Monthly AMC/Pods — in INR or USD.
            </p>
          </div>
        </div>
      </section>

      <Pricing compact />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Prefer a custom quote for your exact scope?
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#475569]">
              Try our interactive Cost Estimator or get a 24-hour fixed proposal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/quote" className="nx-btn-primary">
              <span>Open Cost Estimator</span>
              <HiArrowRight className="text-sm" />
            </Link>
            <button onClick={openQuoteModal} className="nx-btn-secondary">
              <span>Request Custom Quote</span>
            </button>
          </div>
        </div>
      </section>

      <FAQ />
    </div>
  );
};

export default PricingPage;
