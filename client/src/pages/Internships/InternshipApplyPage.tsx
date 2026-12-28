import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { HiCheckCircle, HiArrowRight, HiArrowLeft, HiDocumentArrowUp } from "react-icons/hi2";
import SEO from "@/components/common/SEO";
import { formsService } from "@/services/forms.service";

const roles = [
  "Software Engineering Intern (2026 Cohort)",
  "Full-Stack React & Node.js Engineer",
  "Flutter / React Native Developer",
  "UI/UX Product Designer (Figma)",
  "AI / Python Developer Intern",
];

const InternshipApplyPage: React.FC = () => {
  const location = useLocation();
  const preselected = (location.state as { role?: string } | null)?.role || roles[0];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    roleApplied: preselected,
    experience: "Fresher / Student",
    portfolioUrl: "",
    resumeUrl: "",
    message: "",
    _hp: "",
  });
  const [uploading, setUploading] = useState(false);
  const [resumeName, setResumeName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await formsService.uploadResume(file);
      setResumeName(file.name);
      setFormData((prev) => ({ ...prev, resumeUrl: res.url }));
    } catch (err: unknown) {
      setErrors((prev) => ({
        ...prev,
        resume: err instanceof Error ? err.message : "Could not upload resume.",
      }));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (formData.name.trim().length < 2) errs.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      errs.email = "Enter a valid email.";
    if (formData.phone.replace(/\D/g, "").length < 7)
      errs.phone = "Enter a valid phone number.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      await formsService.submitCareer({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        countryCode: "+91",
      });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0A0F1F] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15";

  return (
    <div className="pt-28 sm:pt-32 pb-20">
      <SEO
        title="Apply — Careers & Internships | NexoraLab Technologies"
        description="Submit your application for open engineering roles and the 2026 internship cohort at NexoraLab Technologies."
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/careers"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0A0F1F] mb-6"
        >
          <HiArrowLeft />
          <span>Back to openings</span>
        </Link>

        <div className="space-y-3 mb-8">
          <span className="nx-eyebrow">
            <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
            Application Form
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
            Join NexoraLab Technologies
          </h1>
          <p className="text-sm text-[#475569]">
            Share your background and a link to work you&apos;re proud of (GitHub, portfolio, or Figma).
          </p>
        </div>

        <div className="rounded-3xl border border-[#E2E8F0] bg-[#F6F8FC] p-7 sm:p-10">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/10 text-[#059669]">
                <HiCheckCircle className="text-3xl" />
              </div>
              <h2 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                Application submitted!
              </h2>
              <p className="text-sm text-[#475569] max-w-md mx-auto">
                Thanks, {formData.name}. Our team reviews every application and
                will reach out at <strong>{formData.email}</strong>.
              </p>
              <Link to="/" className="nx-btn-dark mt-2">
                Back to Home
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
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
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@email.com"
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
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                    Role
                  </label>
                  <select
                    value={formData.roleApplied}
                    onChange={(e) => setFormData({ ...formData, roleApplied: e.target.value })}
                    className={inputClass}
                  >
                    {roles.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                    Experience Level
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className={inputClass}
                  >
                    <option>Fresher / Student</option>
                    <option>0–1 Year</option>
                    <option>1–3 Years</option>
                    <option>3+ Years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                    GitHub / Portfolio Link
                  </label>
                  <input
                    value={formData.portfolioUrl}
                    onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                    placeholder="https://github.com/username"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                  Upload Resume (PDF/DOC)
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#94A3B8] bg-white px-4 py-4 text-xs font-medium text-[#475569] hover:border-[#0052FF] hover:text-[#0052FF] transition">
                  <HiDocumentArrowUp className="text-lg" />
                  <span>
                    {uploading
                      ? "Uploading..."
                      : resumeName
                      ? `Attached: ${resumeName}`
                      : "Click to choose resume file"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFile}
                    className="hidden"
                  />
                </label>
                {errors.resume && <p className="mt-1 text-xs text-red-600">{errors.resume}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                  Why do you want to join?
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share a quick note about your favorite project or stack..."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={submitting || uploading}
                className="nx-btn-primary w-full py-3.5 text-sm disabled:opacity-60"
              >
                <span>{submitting ? "Submitting..." : "Submit Application"}</span>
                <HiArrowRight className="text-sm" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default InternshipApplyPage;
