import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  HiArrowLeft,
  HiBriefcase,
  HiCheckCircle,
  HiEnvelope,
  HiAcademicCap,
  HiClock,
  HiArrowUpTray,
  HiDocumentText,
  HiXMark,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import { toast } from "react-toastify";
import SEO from "@/components/common/SEO";
import { formsService } from "@/services/forms.service";
import { internshipTracks } from "@/components/home/Careers";

const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const InternshipApplyPage: React.FC = () => {
  const location = useLocation();
  const stateTrack = (location.state as { track?: string } | null)?.track;
  const queryTrack = new URLSearchParams(location.search).get("track");

  const initialTrack =
    stateTrack ||
    queryTrack ||
    "NexoraLab Internship Campaign 2026 (General Track)";

  const [selectedTrackTitle, setSelectedTrackTitle] = useState<string>(initialTrack);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [applicantSkills, setApplicantSkills] = useState("");
  const [applicantDuration, setApplicantDuration] = useState(
    "3 Months (Recommended)"
  );
  const [applicantPortfolio, setApplicantPortfolio] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [applicantCover, setApplicantCover] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (stateTrack || queryTrack) {
      setSelectedTrackTitle(stateTrack || queryTrack || initialTrack);
    }
  }, [stateTrack, queryTrack, initialTrack]);

  const validateAndSelectResume = (file: File | undefined) => {
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_RESUME_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );

    if (!hasValidExt) {
      const msg = "Only PDF, DOC, or DOCX resume files are supported.";
      setResumeError(msg);
      toast.error(msg, { theme: "dark" });
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      const msg = "Resume file size must be 5MB or smaller.";
      setResumeError(msg);
      toast.error(msg, { theme: "dark" });
      return;
    }

    setResumeError("");
    setResumeFile(file);
  };

  const handleResumeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSelectResume(e.target.files?.[0]);
  };

  const handleResumeDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    validateAndSelectResume(e.dataTransfer.files?.[0]);
  };

  const handleClearResume = () => {
    setResumeFile(null);
    setResumeError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail || !applicantPhone) {
      toast.error("Please fill all required fields.", { theme: "dark" });
      return;
    }

    if (!resumeFile) {
      const msg = "Please upload your resume (PDF, DOC, or DOCX).";
      setResumeError(msg);
      toast.error(msg, { theme: "dark" });
      return;
    }

    const composedMessage = `Preferred Duration: ${applicantDuration}\n${applicantCover}`;

    setIsSubmitting(true);
    try {
      const uploadedResume = await formsService.uploadResume(resumeFile);

      await formsService.submitCareer({
        name: applicantName,
        email: applicantEmail,
        phone: applicantPhone,
        roleApplied: selectedTrackTitle,
        experience: applicantSkills || "Student / Fresher",
        portfolioUrl: applicantPortfolio,
        resumeUrl: uploadedResume.url,
        message: composedMessage,
        _hp: "",
      });

      toast.success(
        `Internship application submitted for ${selectedTrackTitle}!`,
        { theme: "dark", autoClose: 4500 }
      );

      const waMsg = `Hi NexoraLab Internship Campaign Team,%0A%0AI would like to apply for *${selectedTrackTitle}*:%0A%0A*Name:* ${applicantName}%0A*Email:* ${applicantEmail}%0A*Phone:* ${applicantPhone}%0A*College / Skills:* ${applicantSkills || "Fresher"}%0A*Duration:* ${applicantDuration}%0A*Resume:* ${uploadedResume.url}%0A*Portfolio / GitHub:* ${applicantPortfolio || "N/A"}%0A*Note:* ${applicantCover || "N/A"}%0A%0APlease review my profile.`;

      setSubmittedSuccess(true);
      setApplicantName("");
      setApplicantEmail("");
      setApplicantPhone("");
      setApplicantSkills("");
      setApplicantPortfolio("");
      setApplicantCover("");
      handleClearResume();

      window.open(`https://wa.me/917079884369?text=${waMsg}`, "_blank");
    } catch (err: any) {
      toast.error(
        err?.message || "Unable to submit application right now. Please try again.",
        { theme: "dark" }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-transparent pt-32 sm:pt-36 md:pt-40 pb-24">
      <SEO
        title="Apply for Internship Campaign 2026 | NexoraLab Technologies"
        description="Submit your internship application for NexoraLab Technologies Cohort 2026 in Full-Stack Web, Mobile App Development, AI & Python, UI/UX Design, Cloud/DevOps, and Growth."
        canonical="https://nexoralabtechnologies.in/internships/apply"
      />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/internships"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition"
          >
            <HiArrowLeft className="text-[#38BDF8]" />
            <span>Back to Internship Tracks</span>
          </Link>
        </div>

        {/* Main 2-Column Dedicated Application Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Info & Cohort Benefits */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0D1017] p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] space-y-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#38BDF8]">
                <HiAcademicCap className="text-sm" />
                <span>Internship Campaign 2026</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] leading-tight">
                Apply for Internship Cohort
              </h1>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Complete your application below. Selected interns work on production agency repositories alongside experienced engineers with monthly performance stipends and PPO potential.
              </p>

              <div className="space-y-3 pt-1 text-xs text-slate-300">
                <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#07080D] p-3.5">
                  <HiCheckCircle className="text-[#38BDF8] text-base shrink-0 mt-0.5" />
                  <span>Screening review &amp; call invite within 48 hours</span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#07080D] p-3.5">
                  <HiCheckCircle className="text-[#38BDF8] text-base shrink-0 mt-0.5" />
                  <span>₹6,000 – ₹18,000/mo Stipend + Pre-Placement Offer path</span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#07080D] p-3.5">
                  <HiCheckCircle className="text-[#38BDF8] text-base shrink-0 mt-0.5" />
                  <span>Verified Experience Certificate &amp; Letter of Recommendation</span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#07080D] p-3.5">
                  <HiClock className="text-[#38BDF8] text-base shrink-0 mt-0.5" />
                  <span>Flexible 2, 3 or 6 Months duration (Remote / Siwan Hub)</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-3">
                <a
                  href="mailto:nexoralabtechnologies@gmail.com?subject=Internship%20Campaign%202026%20Application"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#07080D] px-4 py-2.5 text-xs font-semibold text-white hover:border-white/[0.25] transition"
                >
                  <HiEnvelope className="text-[#38BDF8]" />
                  <span>Email Resume</span>
                </a>
                <a
                  href="https://wa.me/917079884369?text=Hi%20NexoraLab%20Team%2C%20I%20would%20like%20to%20apply%20for%20the%20Internship%20Campaign%202026."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] px-4 py-2.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/[0.15] transition"
                >
                  <FaWhatsapp />
                  <span>WhatsApp Cohort Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Dedicated Application Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.09] bg-[#0D1017] p-6 sm:p-9 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.05)]">
              {submittedSuccess ? (
                <div className="text-center py-14 px-4 space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <HiCheckCircle className="text-4xl" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit']">
                    Internship Application Submitted!
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you for applying for <strong className="text-white">{selectedTrackTitle}</strong>. Our engineering team will review your profile within 48 hours.
                  </p>
                  <div className="pt-3 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedSuccess(false)}
                      className="rounded-xl bg-white text-[#07080D] px-5 py-2.5 text-xs font-bold hover:bg-slate-200 transition cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                    <Link
                      to="/internships"
                      className="rounded-xl border border-white/[0.12] bg-[#07080D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/[0.08] transition"
                    >
                      Back to Internship Tracks
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Internship Track *
                    </label>
                    <select
                      value={selectedTrackTitle}
                      onChange={(e) => setSelectedTrackTitle(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-3 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                    >
                      <option value="NexoraLab Internship Campaign 2026 (General Track)">
                        NexoraLab Internship Campaign 2026 (General Track)
                      </option>
                      {internshipTracks.map((track) => (
                        <option key={track.id} value={track.title}>
                          {track.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="e.g. Arjun Sharma"
                        className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-3 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="arjun@domain.com"
                        className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-3 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-3 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        College / Degree &amp; Core Skills *
                      </label>
                      <input
                        type="text"
                        required
                        value={applicantSkills}
                        onChange={(e) => setApplicantSkills(e.target.value)}
                        placeholder="e.g. B.Tech CSE 6th Sem • React, Node"
                        className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-3 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Preferred Internship Duration
                    </label>
                    <select
                      value={applicantDuration}
                      onChange={(e) => setApplicantDuration(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-3 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                    >
                      <option value="2 Months (Summer / Short-Term)">2 Months (Summer / Short-Term)</option>
                      <option value="3 Months (Recommended)">3 Months (Recommended)</option>
                      <option value="6 Months (Industrial + PPO Track)">6 Months (Industrial + PPO Track)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Upload Resume / CV (PDF, DOC, DOCX • Max 5MB) *
                    </label>

                    <input
                      ref={fileInputRef}
                      id="internship-resume-upload"
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleResumeInputChange}
                      className="hidden"
                    />

                    {resumeFile ? (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#38BDF8]/40 bg-[#07080D] px-4 py-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/25">
                            <HiDocumentText className="text-lg" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-white truncate">
                              {resumeFile.name}
                            </p>
                            <p className="text-[11px] font-mono text-emerald-400">
                              {formatFileSize(resumeFile.size)} • Ready to upload
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="rounded-lg border border-white/[0.12] bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/[0.1] transition cursor-pointer"
                          >
                            Change
                          </button>
                          <button
                            type="button"
                            onClick={handleClearResume}
                            aria-label="Remove selected resume"
                            className="rounded-lg border border-white/[0.12] bg-white/[0.04] p-1.5 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition cursor-pointer"
                          >
                            <HiXMark className="text-sm" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label
                        htmlFor="internship-resume-upload"
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleResumeDrop}
                        className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-6 text-center transition cursor-pointer ${
                          isDragging
                            ? "border-[#38BDF8] bg-[#38BDF8]/10"
                            : resumeError
                            ? "border-rose-500/60 bg-rose-500/[0.04]"
                            : "border-white/[0.14] bg-[#07080D] hover:border-[#38BDF8]/50 hover:bg-white/[0.02]"
                        }`}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#38BDF8]">
                          <HiArrowUpTray className="text-lg" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-xs sm:text-sm font-medium text-white">
                            Click to upload resume or drag &amp; drop
                          </p>
                          <p className="text-[11px] font-mono text-slate-500">
                            PDF, DOC, DOCX up to 5MB
                          </p>
                        </div>
                      </label>
                    )}

                    {resumeError && (
                      <p className="mt-1.5 text-xs text-rose-400">{resumeError}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Portfolio / GitHub Profile Link (Optional)
                    </label>
                    <input
                      type="url"
                      value={applicantPortfolio}
                      onChange={(e) => setApplicantPortfolio(e.target.value)}
                      placeholder="https://github.com/yourhandle or portfolio URL"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-3 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Projects Built or Statement of Purpose (Optional)
                    </label>
                    <textarea
                      rows={4}
                      value={applicantCover}
                      onChange={(e) => setApplicantCover(e.target.value)}
                      placeholder="Share 1–2 projects you have built or why you want to join this internship track..."
                      className="w-full rounded-xl border border-white/[0.1] bg-[#07080D] px-4 py-3 text-xs sm:text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none resize-none font-normal"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#07080D] py-3.5 text-xs sm:text-sm font-bold transition hover:bg-slate-200 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#07080D] border-t-transparent" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <HiBriefcase className="text-base" />
                        <span>Submit Application &amp; Connect on WhatsApp</span>
                      </>
                    )}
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

export default InternshipApplyPage;
