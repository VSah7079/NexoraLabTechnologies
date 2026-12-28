import React from "react";
import SEO from "@/components/common/SEO";
import { openCookieSettings } from "@/utils/cookies";

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you submit a quote request, contact form, discovery call booking, or internship application, we collect the contact details you provide (name, email, phone number, company, and project notes) solely to respond to your inquiry.",
  },
  {
    title: "2. Cookies & Consent Controls",
    body: "We use strictly necessary cookies (nx_cookie_consent) to save your privacy preferences and keep site features reliable. With your consent, we may also store an anonymous analytics cookie (nx_vid) to understand country/state-wise traffic trends and optional UTM campaign cookies (nx_utm_source, nx_utm_medium, nx_utm_campaign) to measure ad performance. You can change or revoke consent at any time using the button below.",
  },
  {
    title: "3. How We Use Your Data",
    body: "We use your information to prepare project estimates, schedule calls, deliver requested brochures, evaluate job applications, and improve our software and marketing services. We never sell or rent your personal information to third parties.",
  },
  {
    title: "4. Security & Storage",
    body: "Our backend APIs use HTTPS in production, HTTP security headers, rate limiting, and input sanitization to protect submitted records against unauthorized access.",
  },
  {
    title: "5. Contact & Data Requests",
    body: "To request deletion or correction of your submitted information, email us at nexoralabtechnologies@gmail.com.",
  },
];

const PrivacyPolicy: React.FC = () => (
  <div className="pt-28 sm:pt-32 pb-20">
    <SEO
      title="Privacy & Cookie Policy — NexoraLab Technologies"
      description="How NexoraLab Technologies uses cookies, analytics, and protects your information."
    />
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3 border-b border-[#E2E8F0] pb-6">
        <span className="nx-eyebrow">Legal</span>
        <h1 className="text-4xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
          Privacy &amp; Cookie Policy
        </h1>
        <p className="text-xs font-mono text-[#64748B]">Last updated: December 2026</p>
      </div>
      <div className="space-y-7">
        {sections.map((s) => (
          <div key={s.title} className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              {s.title}
            </h2>
            <p className="text-[15px] text-[#475569] leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-[#E2E8F0]">
        <button onClick={openCookieSettings} className="nx-btn-secondary">
          Manage Cookie Preferences
        </button>
      </div>
    </div>
  </div>
);

export default PrivacyPolicy;
