import React, { useState } from "react";
import { HiArrowRight, HiCheckCircle, HiShieldCheck } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { formsService } from "@/services/forms.service";

const serviceOptions = [
  "Website / Web App Redesign",
  "Custom Web or SaaS Platform",
  "Mobile App (iOS & Android)",
  "Applied AI & Automation",
  "Cloud, DevOps & APIs",
  "Dedicated Engineering Pod",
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
        title="Request a Project Quote — NexoraLab Technologies"
        description="Get a tailored scope outline, architecture recommendation, timeline, and transparent cost estimate within 24 hours."
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
              Free Proposal
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.06] font-['Space_Grotesk']">
              Get a clear estimate in{" "}
              <span className="gradient-text">24 hours.</span>
            </h1>
            <p className="text-base text-[#475569] leading-relaxed">
              No vague ballpark numbers. Tell us what you need and we&apos;ll
              reply with milestone phases, suggested stack, and realistic
              pricing.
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
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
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
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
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
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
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
                    <div className="sm:col-span-1">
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
                      {errors.service && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.service}
                        </p>
                      )}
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
                        <option value="">Select</option>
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
                    <span>
                      {isSubmitting ? "Submitting..." : "Get Free Project Estimate"}
                    </span>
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
