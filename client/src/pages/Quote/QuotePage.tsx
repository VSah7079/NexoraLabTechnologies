import React, { useMemo, useState } from "react";
import { HiArrowRight, HiCheckCircle, HiShieldCheck, HiCalculator } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { formsService } from "@/services/forms.service";

const projectTypes = [
  { id: "redesign", label: "Website / UI Redesign", minL: 0.6, maxL: 1.5, weeks: "2–4 weeks" },
  { id: "saas", label: "Custom Web / SaaS App", minL: 2.0, maxL: 6.0, weeks: "5–10 weeks" },
  { id: "mobile", label: "Mobile App (iOS & Android)", minL: 2.5, maxL: 7.0, weeks: "6–12 weeks" },
  { id: "ai", label: "AI Feature / Automation", minL: 1.5, maxL: 4.5, weeks: "3–8 weeks" },
  { id: "ads", label: "Digital Marketing & Ads", minL: 0.25, maxL: 1.0, weeks: "Monthly retainer" },
];

const addOns = [
  { id: "design", label: "Branding / Figma System", addL: 0.5 },
  { id: "admin", label: "Admin CMS Dashboard", addL: 0.7 },
  { id: "seo", label: "SEO & Social Media Setup", addL: 0.35 },
  { id: "payments", label: "Payments / Subscriptions", addL: 0.4 },
  { id: "cloud", label: "Cloud CI/CD & Hardening", addL: 0.4 },
];

const serviceOptions = [
  "Digital Marketing, Google & Meta Ads",
  "SEO, Local Maps & Social Media Growth",
  "Branding, Logo & Ad Creatives",
  "Website / Web App Redesign",
  "Custom Web or SaaS Platform",
  "Mobile App (iOS & Android)",
  "Applied AI & WhatsApp Automation",
  "Cloud, DevOps & AMC Support",
  "Dedicated Engineering & Growth Pod",
];

const budgetOptions = [
  "Under ₹1.5L / $2K",
  "₹1.5L – ₹4L / $2K – $5K",
  "₹4L – ₹10L / $5K – $12K",
  "₹10L – ₹25L / $12K – $30K",
  "₹25L+ / $30K+",
  "Flexible / Discussion",
];

const timelineOptions = [
  "Urgent (< 1 Month)",
  "1 – 2 Months",
  "2 – 4 Months",
  "Ongoing Monthly Pod",
];

const QuotePage: React.FC = () => {
  const [selectedType, setSelectedType] = useState("redesign");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["design"]);

  const estimate = useMemo(() => {
    const base = projectTypes.find((p) => p.id === selectedType) || projectTypes[0];
    const extra = selectedAddOns.reduce((sum, id) => {
      const found = addOns.find((a) => a.id === id);
      return sum + (found ? found.addL : 0);
    }, 0);
    return {
      range: `₹${(base.minL + extra).toFixed(1)}L – ₹${(base.maxL + extra).toFixed(1)}L`,
      weeks: base.weeks,
    };
  }, [selectedType, selectedAddOns]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "+91",
    company: "",
    service: "",
    budget: "",
    timeline: "1 – 2 Months",
    message: "",
    _hp: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (formData.name.trim().length < 2) errs.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      errs.email = "Enter a valid email address.";
    if (formData.phone.replace(/\D/g, "").length < 7)
      errs.phone = "Enter a valid phone number.";
    if (!formData.service) errs.service = "Select a service type.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await formsService.submitQuote({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        budget: formData.budget || estimate.range,
        message: `${formData.message}\n\n[Estimator: ${selectedType}, Add-ons: ${selectedAddOns.join(", ") || "none"}, Est: ${estimate.range}]`.trim(),
      });
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0A0F1F] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15";

  return (
    <div className="pt-28 sm:pt-32 pb-20">
      <SEO
        title="Get a Project Quote & Cost Estimator — Build Website, App or Software | NexoraLab"
        description="Need a website, mobile app, e-commerce store, CRM/ERP, AI system, or custom software project built? Estimate cost & timeline instantly and get a proposal from Bihar's No. 1 software agency."
        keywords={[
          "project cost estimator software India",
          "website development cost in Bihar",
          "app development cost Patna Siwan",
          "build software project quote",
          "website banwane ka kharcha Bihar",
          "custom software proposal India",
          "hire agency to build app website",
          "NexoraLab Technologies quote",
        ]}
        schema={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://nexoralabtechnologies.com/" },
            { "@type": "ListItem", position: 2, name: "Get Quote", item: "https://nexoralabtechnologies.com/quote" },
          ],
        }}
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Interactive Cost & Timeline Estimator */}
        <div className="rounded-3xl border border-[#E2E8F0] bg-[#070B18] p-7 sm:p-10 text-white relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 nx-grid-dark opacity-35" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div>
                <span className="nx-eyebrow-dark">
                  <HiCalculator className="text-sm" />
                  Quick Cost &amp; Timeline Estimator
                </span>
                <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] font-['Space_Grotesk']">
                  Get a rough ballpark before you submit.
                </h1>
              </div>

              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-400 mb-2.5">
                  1. Project Type
                </p>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setSelectedType(p.id)}
                      className={`rounded-xl px-4 py-2.5 text-xs font-semibold border transition cursor-pointer ${
                        selectedType === p.id
                          ? "border-[#00B8FF] bg-[#0052FF] text-white"
                          : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/35"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-400 mb-2.5">
                  2. Optional Modules
                </p>
                <div className="flex flex-wrap gap-2">
                  {addOns.map((a) => {
                    const active = selectedAddOns.includes(a.id);
                    return (
                      <button
                        type="button"
                        key={a.id}
                        onClick={() => toggleAddOn(a.id)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-medium border transition cursor-pointer ${
                          active
                            ? "border-[#38C9FF]/70 bg-[#00B8FF]/15 text-[#7DE0FF]"
                            : "border-white/12 bg-white/[0.03] text-slate-400 hover:text-white"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {a.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-6 space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#38C9FF]">
                Indicative Range
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white font-['Space_Grotesk']">
                {estimate.range}
              </div>
              <p className="text-xs text-slate-300">
                Estimated timeline: <strong className="text-white">{estimate.weeks}</strong>
              </p>
              <p className="text-[11px] text-slate-400 pt-2 border-t border-white/10">
                Final fixed quote depends on exact scope &amp; integrations — submit
                below for a 24-hour breakdown.
              </p>
            </div>
          </div>
        </div>

        {/* Proposal Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
              Free Proposal
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.08] font-['Space_Grotesk']">
              Lock in your exact milestone plan.
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              No vague ballpark numbers. Tell us what you need and we&apos;ll
              reply with milestone phases, suggested stack, and realistic pricing.
            </p>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6F8FC] p-6 space-y-3 text-sm">
              <div className="flex items-center gap-2.5 font-semibold text-[#0A0F1F]">
                <HiShieldCheck className="text-lg text-[#0052FF]" />
                <span>What you receive</span>
              </div>
              <ul className="space-y-2 text-[#475569]">
                {[
                  "Recommended architecture & stack",
                  "Week-by-week delivery milestones",
                  "Fixed quote or monthly pod options",
                  "Optional mutual NDA before deeper scoping",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0052FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F6F8FC] p-7 sm:p-10">
              {isSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/10 text-[#059669]">
                    <HiCheckCircle className="text-3xl" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    Quote request received!
                  </h2>
                  <p className="text-sm text-[#475569] max-w-md mx-auto">
                    Thank you, {formData.name}. We&apos;re reviewing your
                    requirements and will send a structured estimate to{" "}
                    {formData.email} within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <input
                    type="text"
                    name="_hp"
                    value={formData._hp}
                    onChange={handleChange}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={inputClass}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className={inputClass}
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={inputClass}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Company / Brand
                      </label>
                      <input
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Optional"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Service *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select</option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Use {estimate.range}</option>
                        {budgetOptions.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Timeline
                      </label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        {timelineOptions.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                      Project Summary
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Key features, goals, reference links, or anything else helpful..."
                      className={inputClass}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="nx-btn-primary w-full py-3.5 text-[14.5px] disabled:opacity-60"
                  >
                    <span>{isSubmitting ? "Submitting..." : "Get Free Project Estimate"}</span>
                    <HiArrowRight className="text-base" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuotePage;
