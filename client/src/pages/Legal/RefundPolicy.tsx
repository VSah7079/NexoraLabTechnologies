import React from "react";
import SEO from "@/components/common/SEO";

const sections = [
  {
    title: "1. Milestone-Based Billing",
    body: "Projects are billed in transparent milestones linked to reviewed deliverables. Each phase requires your sign-off before proceeding to the next.",
  },
  {
    title: "2. Cancellations",
    body: "Either party may pause or cancel an engagement in writing before the start of a new sprint or milestone. Work already completed and delivered up to the cancellation date remains payable.",
  },
  {
    title: "3. Refund Eligibility",
    body: "If an advance deposit is made and work has not yet commenced, you may request a full refund within 7 business days by emailing nexoralabtechnologies@gmail.com.",
  },
];

const RefundPolicy: React.FC = () => (
  <div className="pt-28 sm:pt-32 pb-20">
    <SEO title="Refund Policy — NexoraLab Technologies" description="Transparent cancellation and refund policy at NexoraLab Technologies." />
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3 border-b border-[#E2E8F0] pb-6">
        <span className="nx-eyebrow">Legal</span>
        <h1 className="text-4xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">Refund &amp; Cancellation Policy</h1>
        <p className="text-xs font-mono text-[#64748B]">Last updated: December 2026</p>
      </div>
      <div className="space-y-7">
        {sections.map((s) => (
          <div key={s.title} className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">{s.title}</h2>
            <p className="text-[15px] text-[#475569] leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default RefundPolicy;
