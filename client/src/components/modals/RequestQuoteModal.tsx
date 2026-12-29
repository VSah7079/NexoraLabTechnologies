import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiXMark,
  HiCheckCircle,
  HiClock,
  HiArrowRight,
  HiEnvelope,
  HiPhone,
  HiShieldCheck,
} from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";
import { formsService } from "@/services/forms.service";

const phoneRules: Record<string, { min: number; max: number; label: string; placeholder: string }> = {
  "+91": { min: 10, max: 10, label: "IN (+91)", placeholder: "9876543210" },
  "+1": { min: 10, max: 10, label: "US (+1)", placeholder: "2025551234" },
  "+44": { min: 10, max: 11, label: "UK (+44)", placeholder: "7911123456" },
  "+971": { min: 9, max: 9, label: "UAE (+971)", placeholder: "501234567" },
  "+65": { min: 8, max: 8, label: "SG (+65)", placeholder: "91234567" },
  "+61": { min: 9, max: 9, label: "AU (+61)", placeholder: "412345678" },
  "+49": { min: 10, max: 11, label: "DE (+49)", placeholder: "15112345678" },
};

const serviceOptions = [
  "Digital Marketing, Google & Meta Ads",
  "SEO, Local Maps & Social Media Growth",
  "Branding, Logo & UI/UX Design",
  "Website / Web App Redesign",
  "Custom Web or SaaS Engineering",
  "Mobile App Development (Flutter / React Native)",
  "Applied AI & WhatsApp Automation",
  "Cloud Infrastructure, DevOps & AMC",
  "Dedicated Engineering & Growth Pod",
  "Other Custom Project",
];

const budgetOptions = [
  "Under ₹1.5L / $2K",
  "₹1.5L – ₹4L / $2K – $5K",
  "₹4L – ₹10L / $5K – $12K",
  "₹10L – ₹25L / $12K – $30K",
  "₹25L+ / $30K+",
  "Flexible / Discussion Based",
];

const RequestQuoteModal: React.FC = () => {
  const { isQuoteModalOpen, closeQuoteModal } = useModal();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    service: "",
    budget: "",
    message: "",
    _hp: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const currentRule = phoneRules[formData.countryCode] || {
    min: 7,
    max: 15,
    label: "Phone",
    placeholder: "Phone number",
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (formData.name.trim().length < 2) newErrors.name = "Enter at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      newErrors.email = "Enter a valid business email.";
    const digits = formData.phone.replace(/\D/g, "");
    if (!digits || digits.length < currentRule.min || digits.length > currentRule.max) {
      newErrors.phone =
        currentRule.min === currentRule.max
          ? `Must be ${currentRule.min} digits.`
          : `Must be ${currentRule.min}–${currentRule.max} digits.`;
    }
    if (!formData.service) newErrors.service = "Select a service.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, currentRule.max) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await formsService.submitQuote({
        name: formData.name.trim(),
        email: formData.email.trim(),
        countryCode: formData.countryCode,
        phone: formData.phone.trim(),
        service: formData.service,
        budget: formData.budget || "Flexible / Discussion Based",
        message: formData.message.trim() || "No message provided",
        _hp: formData._hp,
      });
      setIsSuccess(true);
    } catch {
      setErrors({
        global: "Could not submit right now. Email us at nexoralabtechnologies@gmail.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    closeQuoteModal();
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({
        name: "",
        email: "",
        countryCode: "+91",
        phone: "",
        service: "",
        budget: "",
        message: "",
        _hp: "",
      });
      setErrors({});
    }, 260);
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-[13px] text-[#0A0F1F] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:bg-white focus:ring-2 focus:ring-[#0052FF]/15";

  return (
    <AnimatePresence>
      {isQuoteModalOpen && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0A0F1F]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_32px_90px_-20px_rgba(10,15,31,0.35)] my-auto flex flex-col md:flex-row"
          >
            {/* Top Brand Ribbon Hairline */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px] z-30"
              style={{
                background:
                  "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
              }}
            />

            <button
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0A0F1F] transition hover:bg-[#F1F5F9] cursor-pointer"
            >
              <HiXMark className="text-lg" />
            </button>

            {/* Left Brand Trust Panel */}
            <div className="hidden md:flex md:w-[38%] flex-col justify-between bg-[#070B18] p-7 text-white relative overflow-hidden">
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-35 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, #00B8FF 0%, #0052FF 50%, #5B2EFF 85%, transparent 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-0 nx-grid-dark opacity-35" />

              <div className="relative z-10 space-y-3">
                <span className="nx-eyebrow-dark">
                  <span className="h-2 w-2 rounded-[2px] bg-[#00B8FF]" />
                  Free Estimate
                </span>
                <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] font-['Space_Grotesk']">
                  Scope your next build in under 24 hours.
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Share your requirements and our lead engineers will respond
                  with milestones, stack advice, and honest pricing.
                </p>
              </div>

              <div className="relative z-10 space-y-3 my-6">
                {[
                  "Fixed milestones or monthly pod",
                  "100% source code & IP ownership",
                  "NDA signed before deep scoping",
                  "Weekly live Friday demos",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <HiShieldCheck className="text-[#38C9FF] text-base shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="relative z-10 pt-4 border-t border-white/[0.1] space-y-2 text-[11.5px] text-slate-300">
                <a
                  href="mailto:nexoralabtechnologies@gmail.com"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <HiEnvelope className="text-[#38C9FF] shrink-0" />
                  <span className="truncate">nexoralabtechnologies@gmail.com</span>
                </a>
                <a
                  href="tel:+916361702571"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <HiPhone className="text-[#38C9FF] shrink-0" />
                  <span>+91 63617 02571</span>
                </a>
              </div>
            </div>

            {/* Right Clean Light Form Panel */}
            <div className="w-full md:w-[62%] p-6 sm:p-8 bg-white">
              {isSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/10 text-[#059669]">
                    <HiCheckCircle className="text-3xl" />
                  </div>
                  <h4 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    Estimate request sent!
                  </h4>
                  <p className="text-sm text-[#475569] max-w-sm mx-auto leading-relaxed">
                    Thank you, {formData.name}. Our team will review your brief
                    and follow up at <strong>{formData.email}</strong> within 24
                    hours.
                  </p>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F6F8FC] border border-[#E2E8F0] px-4 py-1.5 text-xs text-[#475569]">
                    <HiClock className="text-[#0052FF]" />
                    <span>Typical reply: under 4 business hours</span>
                  </div>
                  <div className="pt-2">
                    <button onClick={handleClose} className="nx-btn-dark px-7">
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-5 pr-8">
                    <h2 className="text-2xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
                      Start a Project
                    </h2>
                    <p className="text-xs text-[#64748B] mt-1">
                      Tell us briefly about what you want to build or redesign.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                    <input
                      type="text"
                      name="_hp"
                      value={formData._hp}
                      onChange={handleChange}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                          Full Name *
                        </label>
                        <input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className={`${inputClass} ${errors.name ? "border-red-500" : ""}`}
                        />
                        {errors.name && <p className="mt-1 text-[11px] text-red-600">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className={`${inputClass} ${errors.email ? "border-red-500" : ""}`}
                        />
                        {errors.email && <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-12 gap-3">
                      <div className="col-span-5 sm:col-span-4">
                        <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                          Code
                        </label>
                        <select
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className={inputClass}
                        >
                          {Object.entries(phoneRules).map(([code, r]) => (
                            <option key={code} value={code}>
                              {r.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-span-7 sm:col-span-8">
                        <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder={currentRule.placeholder}
                          className={`${inputClass} ${errors.phone ? "border-red-500" : ""}`}
                        />
                        {errors.phone && <p className="mt-1 text-[11px] text-red-600">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                          Service *
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={`${inputClass} ${errors.service ? "border-red-500" : ""}`}
                        >
                          <option value="">Choose service</option>
                          {serviceOptions.map((svc) => (
                            <option key={svc} value={svc}>
                              {svc}
                            </option>
                          ))}
                        </select>
                        {errors.service && <p className="mt-1 text-[11px] text-red-600">{errors.service}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                          Budget Range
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
                      <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                        Project Brief
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Goals, features, current URL (if redesigning), or target launch window..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    {errors.global && (
                      <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                        {errors.global}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="nx-btn-primary w-full py-3 text-sm disabled:opacity-60"
                    >
                      <span>{isSubmitting ? "Submitting..." : "Get Free Project Estimate"}</span>
                      <HiArrowRight className="text-sm" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default RequestQuoteModal;
