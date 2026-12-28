import React from "react";
import SEO from "@/components/common/SEO";

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you submit a quote request, contact form, discovery call booking, or internship application, we collect the contact details you provide (name, email, phone number, company, and project notes) solely to respond to your inquiry.",
  },
  {
    title: "2. How We Use Your Data",
    body: "We use your information to prepare project estimates, schedule calls, deliver requested brochures, evaluate job applications, and improve our software services. We never sell or rent your personal information to third parties.",
  },
  {
    title: "3. Security & Storage",
    body: "Our backend APIs use HTTPS in production, HTTP security headers, rate limiting, and input sanitization to protect submitted records against unauthorized access.",
  },
  {
    title: "4. Contact & Data Requests",
    body: "To request deletion or correction of your submitted information, email us at nexoralabtechnologies@gmail.com.",
  },
];

const PrivacyPolicy: React.FC = () => (
  <div className="pt-28 sm:pt-32 pb-20">
    <SEO title="Privacy Policy — NexoraLab Technologies" description="How NexoraLab Technologies collects, uses, and protects your information." />
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3 border-b border-[#E2E8F0] pb-6">
        <span className="nx-eyebrow">Legal</span>
        <h1 className="text-4xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">Privacy Policy</h1>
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

export default PrivacyPolicy;
