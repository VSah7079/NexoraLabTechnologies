import React, { useState } from "react";
import {
  HiEnvelope,
  HiPhone,
  HiMapPin,
  HiCheckCircle,
  HiClock,
  HiArrowRight,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import SEO from "@/components/common/SEO";
import { formsService } from "@/services/forms.service";

const serviceOptions = [
  "Digital Marketing, Google & Meta Ads",
  "SEO, Local Maps & Social Media Growth",
  "Branding, Logo & Ad Creatives",
  "Website / Web App Redesign",
  "Custom Web or SaaS Platform",
  "Mobile App (Flutter / React Native)",
  "Applied AI & WhatsApp Automation",
  "Cloud, DevOps & AMC Support",
  "Dedicated Engineering Pod",
];

const budgetOptions = [
  "Under ₹1.5L / $2K",
  "₹1.5L – ₹4L / $2K – $5K",
  "₹4L – ₹10L / $5K – $12K",
  "₹10L – ₹25L / $12K – $30K",
  "₹25L+ / $30K+",
  "Not sure yet",
];

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "+91",
    service: "",
    budget: "",
    message: "",
    _hp: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (formData.name.trim().length < 2) {
      errs.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    const digits = formData.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      errs.phone = "Please enter a valid phone number.";
    }
    if (!formData.service) {
      errs.service = "Please select a service.";
    }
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
      await formsService.submitContact({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        countryCode: formData.countryCode,
        company: "",
        service: formData.service,
        budget: formData.budget || "Not sure yet",
        message: formData.message.trim() || "General inquiry",
        _hp: formData._hp,
      });
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0A0F1F] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15";

  return (
    <div className="pt-28 sm:pt-32 pb-20">
      <SEO
        title="Contact Bihar No. 1 Software Agency — Start Your Project | NexoraLab Technologies"
        description="Contact NexoraLab Technologies in Siwan, Bihar for custom websites, mobile apps, AI automation, software projects, Google & Meta Ads, and SEO. Call/WhatsApp +91 63617 02571."
        keywords={[
          "contact software company in Bihar",
          "hire software agency Siwan Patna",
          "website developer contact number Bihar",
          "app development contact Bihar",
          "digital marketing agency contact Siwan",
          "project consultation NexoraLab",
        ]}
        schema={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://nexoralabtechnologies.com/" },
            { "@type": "ListItem", position: 2, name: "Contact", item: "https://nexoralabtechnologies.com/contact" },
          ],
        }}
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
                Contact Studio
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-[#0A0F1F] tracking-[-0.04em] leading-[1.06] font-['Space_Grotesk']">
                Tell us what you&apos;re{" "}
                <span className="gradient-text">building next.</span>
              </h1>
              <p className="text-base text-[#475569] leading-relaxed">
                Drop a quick note with your goals, timeline, or redesign link.
                Our engineering lead typically responds within one business day.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#E2E8F0]">
              <a
                href="mailto:nexoralabtechnologies@gmail.com"
                className="flex items-center gap-3.5 text-sm font-medium text-[#0A0F1F] hover:text-[#0052FF] pt-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] text-[#0052FF]">
                  <HiEnvelope className="text-lg" />
                </span>
                <span>nexoralabtechnologies@gmail.com</span>
              </a>

              <a
                href="tel:+916361702571"
                className="flex items-center gap-3.5 text-sm font-medium text-[#0A0F1F] hover:text-[#0052FF]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] text-[#0052FF]">
                  <HiPhone className="text-lg" />
                </span>
                <span>+91 63617 02571</span>
              </a>

              <div className="flex items-center gap-3.5 text-sm text-[#475569]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] text-[#0052FF]">
                  <HiMapPin className="text-lg" />
                </span>
                <span>Siwan, Bihar 841226, India • Serving Global Clients</span>
              </div>

              <div className="flex items-center gap-3.5 text-sm text-[#475569]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] text-[#059669]">
                  <HiClock className="text-lg" />
                </span>
                <span>Mon–Sat · 9:00 AM – 8:00 PM IST</span>
              </div>
            </div>

            <a
              href="https://wa.me/916361702571?text=Hi%20NexoraLab%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors"
            >
              <FaWhatsapp className="text-lg" />
              <span>Chat directly on WhatsApp</span>
            </a>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F6F8FC] p-7 sm:p-10">
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/10 text-[#059669]">
                    <HiCheckCircle className="text-3xl" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    Message received!
                  </h2>
                  <p className="text-sm text-[#475569] max-w-md mx-auto">
                    Thanks, {formData.name}. Our team will review your project
                    brief and reply to {formData.email} within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        countryCode: "+91",
                        service: "",
                        budget: "",
                        message: "",
                        _hp: "",
                      });
                    }}
                    className="nx-btn-secondary mt-2"
                  >
                    Send another message
                  </button>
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
                        placeholder="Vikram Sharma"
                        className={inputClass}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Work Email *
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
                        Estimated Budget
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select range</option>
                        {budgetOptions.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                      What do you need help with? *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Choose a service</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1 text-xs text-red-600">{errors.service}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Briefly describe your goals, current site link (if any), and target launch window..."
                      className={inputClass}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="nx-btn-primary w-full py-3.5 text-[14.5px] disabled:opacity-60"
                  >
                    <span>
                      {isSubmitting ? "Sending..." : "Send Project Inquiry"}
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

export default ContactPage;
