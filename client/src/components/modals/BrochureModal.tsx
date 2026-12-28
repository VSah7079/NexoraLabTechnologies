import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiXMark, HiCheckCircle, HiDocumentArrowDown } from "react-icons/hi2";
import { useModal } from "@/context/ModalContext";
import { formsService } from "@/services/forms.service";

const BrochureModal: React.FC = () => {
  const { isBrochureModalOpen, closeBrochureModal } = useModal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    _hp: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (formData.name.trim().length < 2) newErrors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      newErrors.email = "Enter a valid email address.";
    const digits = formData.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15)
      newErrors.phone = "Enter a valid phone number.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
      await formsService.submitBrochure({
        name: formData.name.trim(),
        email: formData.email.trim(),
        countryCode: formData.countryCode,
        phone: formData.phone.trim(),
        _hp: formData._hp,
      });
      setIsSuccess(true);
    } catch {
      setErrors({ global: "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    closeBrochureModal();
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({ name: "", email: "", countryCode: "+91", phone: "", _hp: "" });
      setErrors({});
    }, 260);
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0A0F1F] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:bg-white focus:ring-2 focus:ring-[#0052FF]/15";

  return (
    <AnimatePresence>
      {isBrochureModalOpen && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 overflow-y-auto">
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
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[0_32px_80px_-20px_rgba(10,15,31,0.35)]"
          >
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{
                background:
                  "linear-gradient(90deg, #00B8FF 0%, #0052FF 48%, #5B2EFF 100%)",
              }}
            />

            <button
              onClick={handleClose}
              aria-label="Close"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0A0F1F] hover:bg-[#F1F5F9] cursor-pointer"
            >
              <HiXMark className="text-lg" />
            </button>

            {isSuccess ? (
              <div className="text-center py-6 space-y-3">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/10 text-[#059669]">
                  <HiCheckCircle className="text-3xl" />
                </div>
                <h3 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                  Deck sent!
                </h3>
                <p className="text-sm text-[#475569]">
                  We&apos;ve sent the NexoraLab capabilities deck to{" "}
                  <strong>{formData.email}</strong>.
                </p>
                <button onClick={handleClose} className="nx-btn-dark mt-2 px-7">
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-6 pr-6 space-y-2">
                  <span className="nx-eyebrow">
                    <span className="h-2 w-2 rounded-[2px] bg-[#5B2EFF]" />
                    Agency Deck 2026
                  </span>
                  <h3 className="text-2xl font-bold text-[#0A0F1F] tracking-[-0.03em] font-['Space_Grotesk']">
                    Download Capabilities Brochure
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Services, engineering process, case studies, and engagement
                    pricing in one clean PDF.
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

                  <div className="grid grid-cols-12 gap-2.5">
                    <div className="col-span-5">
                      <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                        Country
                      </label>
                      <select
                        name="countryCode"
                        value={formData.countryCode}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="+91">IN (+91)</option>
                        <option value="+1">US (+1)</option>
                        <option value="+44">UK (+44)</option>
                        <option value="+971">UAE (+971)</option>
                        <option value="+65">SG (+65)</option>
                        <option value="+61">AU (+61)</option>
                      </select>
                    </div>
                    <div className="col-span-7">
                      <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="9876543210"
                        className={`${inputClass} ${errors.phone ? "border-red-500" : ""}`}
                      />
                      {errors.phone && <p className="mt-1 text-[11px] text-red-600">{errors.phone}</p>}
                    </div>
                  </div>

                  {errors.global && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                      {errors.global}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="nx-btn-primary w-full py-3 mt-1 disabled:opacity-60"
                  >
                    <HiDocumentArrowDown className="text-base" />
                    <span>{isSubmitting ? "Sending..." : "Send Brochure"}</span>
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BrochureModal;
