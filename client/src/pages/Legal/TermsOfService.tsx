import React from "react";
import SEO from "@/components/common/SEO";

const sections = [
  {
    title: "1. Engagement Scope",
    body: "Every software project, redesign, or retainer is governed by a written Statement of Work (SOW) outlining deliverables, milestones, payment schedule, and timeline.",
  },
  {
    title: "2. Intellectual Property Ownership",
    body: "Upon completion of agreed milestone payments, 100% of custom source code, Figma design files, and project documentation created specifically for the client transfer to the client.",
  },
  {
    title: "3. Confidentiality",
    body: "We treat client ideas, repositories, credentials, and business data as strictly confidential. Mutual NDAs are executed on request before deep technical scoping.",
  },
  {
    title: "4. Contact",
    body: "Questions about these terms? Email nexoralabtechnologies@gmail.com.",
  },
];

const TermsOfService: React.FC = () => (
  <div className="pt-28 sm:pt-32 pb-20">
    <SEO title="Terms of Service — NexoraLab Technologies" description="Official engagement terms and policies for NexoraLab Technologies." />
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3 border-b border-[#E2E8F0] pb-6">
        <span className="nx-eyebrow">Legal</span>
        <h1 className="text-4xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">Terms of Service</h1>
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

export default TermsOfService;
