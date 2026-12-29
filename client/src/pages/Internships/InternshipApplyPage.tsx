import React, { useMemo, useState } from "react";
import { useLocation, Link, useSearchParams, useNavigate } from "react-router-dom";
import {
  HiCheckCircle,
  HiArrowRight,
  HiArrowLeft,
  HiDocumentArrowUp,
  HiCheckBadge,
  HiDocumentCheck,
  HiInformationCircle,
  HiAcademicCap,
  HiClock,
  HiMapPin,
  HiEnvelope,
  HiArrowRightOnRectangle,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import SEO from "@/components/common/SEO";
import { formsService } from "@/services/forms.service";
import { internAuthService, type InternStudent } from "@/services/internAuth.service";
import InternshipAuthGate from "./InternshipAuthGate";
import {
  INTERNSHIP_CATEGORIES,
  INTERNSHIP_DURATIONS,
  INTERNSHIP_MODES,
  INTERNSHIP_ROLES,
} from "@/data/internships";

const DEGREE_OPTIONS = [
  "B.Tech / B.E.",
  "BCA",
  "MCA",
  "B.Sc (CS / IT)",
  "M.Sc (CS / IT)",
  "BBA / MBA",
  "B.Com / B.A.",
  "Diploma / Polytechnic",
  "12th Pass / Self-Taught",
  "Other",
];

const YEAR_OPTIONS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "Final Year",
  "Recent Graduate",
  "Working Professional",
];

const AVAILABILITY_OPTIONS = [
  "Immediate",
  "Within 1 Week",
  "Next Month",
  "After Semester Exams",
];

const InternshipApplyPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryRole = searchParams.get("role");
  const stateRole = (location.state as { role?: string } | null)?.role;

  const [student, setStudent] = useState<InternStudent | null>(() =>
    internAuthService.isLoggedIn() ? internAuthService.getStudent() : null
  );

  const initialRole = useMemo(() => {
    const candidate = queryRole || stateRole;
    if (candidate) {
      const exactIntern = INTERNSHIP_ROLES.find(
        (r) => r.title.toLowerCase() === candidate.toLowerCase()
      );
      if (exactIntern) return exactIntern.title;
      return candidate;
    }
    return INTERNSHIP_ROLES[0].title;
  }, [queryRole, stateRole]);

  const [formData, setFormData] = useState({
    name: student?.name || "",
    email: student?.email || "",
    phone: student?.phone || "",
    cityState: "",
    college: "",
    degree: "B.Tech / B.E.",
    academicYear: "3rd Year",
    roleApplied: initialRole,
    duration: INTERNSHIP_DURATIONS[1],
    workMode: INTERNSHIP_MODES[0],
    availability: AVAILABILITY_OPTIONS[0],
    experience: "Beginner / Student",
    portfolioUrl: "",
    linkedinUrl: "",
    resumeUrl: "",
    message: "",
    agreedUnpaid: false,
    _hp: "",
  });

  const [uploading, setUploading] = useState(false);
  const [resumeName, setResumeName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [portalToken, setPortalToken] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedInternRole = useMemo(
    () => INTERNSHIP_ROLES.find((r) => r.title === formData.roleApplied),
    [formData.roleApplied]
  );

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/\.(pdf|doc|docx)$/i.test(file.name)) {
      setErrors((prev) => ({ ...prev, resume: "Only PDF, DOC, or DOCX files are allowed." }));
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, resume: "File must be 5MB or smaller (PDF/DOC/DOCX)." }));
      e.target.value = "";
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.resume;
      return next;
    });
    setUploading(true);
    try {
      const res = await formsService.uploadResume(file);
      setResumeName(file.name);
      setFormData((prev) => ({ ...prev, resumeUrl: res.url }));
    } catch (err: unknown) {
      setResumeName("");
      setFormData((prev) => ({ ...prev, resumeUrl: "" }));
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
    if (formData.name.trim().length < 2) errs.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      errs.email = "Please enter a valid email address.";
    if (formData.phone.replace(/\D/g, "").length < 10)
      errs.phone = "Please enter a valid 10-digit phone / WhatsApp number.";
    if (formData.cityState.trim().length < 2)
      errs.cityState = "Please enter your city and state.";
    if (formData.college.trim().length < 2)
      errs.college = "Please enter your college, university, or institute name.";
    if (!formData.resumeUrl || !formData.resumeUrl.trim())
      errs.resume = "Resume upload is required. Please upload your CV (PDF, DOC, or DOCX) to submit.";
    if (!formData.agreedUnpaid)
      errs.agreedUnpaid =
        "Please confirm that you understand this is an unpaid internship with Offer Letter & Certificate.";

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const structuredSummary = [
        `Type: Unpaid Internship (Offer Letter + Certificate)`,
        `Role: ${formData.roleApplied}`,
        `City/State: ${formData.cityState.trim()}`,
        `College/Institute: ${formData.college.trim()}`,
        `Degree & Year: ${formData.degree} (${formData.academicYear})`,
        `Duration: ${formData.duration}`,
        `Work Mode: ${formData.workMode}`,
        `Availability: ${formData.availability}`,
        formData.linkedinUrl.trim() ? `LinkedIn: ${formData.linkedinUrl.trim()}` : null,
        `Unpaid Policy Acknowledged: YES`,
        formData.message.trim() ? `Note: ${formData.message.trim()}` : null,
      ]
        .filter(Boolean)
        .join(" | ")
        .slice(0, 2900);

      const compactExperience = `${formData.experience} | ${formData.duration} | ${
        formData.workMode.split(" (")[0]
      }`.slice(0, 190);

      const res = await internAuthService.applyInternship({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        countryCode: "+91",
        roleApplied: formData.roleApplied.slice(0, 145),
        experience: compactExperience,
        portfolioUrl: formData.portfolioUrl.trim() || formData.linkedinUrl.trim(),
        resumeUrl: formData.resumeUrl,
        message: structuredSummary,
        college: formData.college.trim(),
        degree: `${formData.degree} (${formData.academicYear})`,
        cityState: formData.cityState.trim(),
        duration: formData.duration,
        availability: formData.availability,
        linkedinUrl: formData.linkedinUrl.trim(),
        note: formData.message.trim(),
      });

      setReferenceId(res?.data?.id || `NXL-${Date.now().toString(36).toUpperCase()}`);
      if (res?.data?.portalToken) setPortalToken(res.data.portalToken);
      navigate("/internship-portal", {
        replace: true,
        state: { justApplied: true, role: formData.roleApplied },
      });
    } catch (err: unknown) {
      setErrors((prev) => ({
        ...prev,
        submit: err instanceof Error ? err.message : "Could not submit application.",
      }));
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0A0F1F] placeholder:text-[#94A3B8] outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15";
  const labelClass = "block text-xs font-semibold text-[#0A0F1F] mb-1.5";
  const categoryList = INTERNSHIP_CATEGORIES.filter((c) => c !== "All");

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F6F8FC] min-h-screen">
      <SEO
        title="Apply for Free Online Internship (Offer Letter + Certificate) | NexoraLab Technologies"
        description="Register and apply online for NexoraLab Technologies free remote (WFH) internships across 24+ roles in Web Dev, React, Python, AI/ML, UI/UX, Digital Marketing, Ads, SEO, QA, DevOps, HR & Business. Instant OTP verification, Offer Letter & verified Completion Certificate."
        keywords={[
          "apply for internship online",
          "internship registration form",
          "free internship apply online",
          "remote internship application 2026",
          "internship with offer letter apply",
          "online internship certificate apply",
          "unpaid remote internship India",
          "web development internship apply",
          "software internship apply Bihar",
          "IT internship Siwan Patna apply",
          "BTech BCA MCA internship apply",
          "NexoraLab Technologies internship form",
          "student internship portal NexoraLab",
        ]}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Apply for Free Remote Internship — NexoraLab Technologies",
            url: "https://nexoralabtechnologies.com/internships/apply",
            description:
              "Online registration and application form for NexoraLab Technologies 2026 unpaid remote internship cohort with Offer Letter and verified Completion Certificate.",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://nexoralabtechnologies.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Internships",
                item: "https://nexoralabtechnologies.com/internships",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Apply",
                item: "https://nexoralabtechnologies.com/internships/apply",
              },
            ],
          },
        ]}
      />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Link
          to="/internships"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0052FF] mb-6"
        >
          <HiArrowLeft />
          <span>Back to all internship roles</span>
        </Link>

        {/* Page Header */}
        <div className="max-w-3xl space-y-3 mb-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="nx-eyebrow">
              <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
              Internship Application Form
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#F59E0B]/30 bg-[#FFFBEB] px-3 py-1 text-[11px] font-mono font-semibold text-[#B45309]">
              Unpaid • Offer Letter + Certificate
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tracking-[-0.03em]">
            Apply for the 2026 NexoraLab Cohort
          </h1>
          <p className="text-sm sm:text-base text-[#475569]">
            Submit your details below. Selected interns receive an official{" "}
            <strong>Offer Letter</strong> upon joining and a verified{" "}
            <strong>Completion Certificate</strong> after completing the project.
          </p>
        </div>

        {/* Show Student Register / Login Gate before opening Application Form */}
        {!student ? (
          <InternshipAuthGate
            selectedRole={initialRole}
            onSuccess={(loggedStudent) => {
              setStudent(loggedStudent);
              setFormData((prev) => ({
                ...prev,
                name: prev.name || loggedStudent.name,
                email: loggedStudent.email,
                phone: prev.phone || loggedStudent.phone,
              }));
            }}
          />
        ) : (
        <>
        {/* Logged-in Student Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE5F5] bg-white px-5 py-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-[#475569]">
              Logged in as <strong className="text-[#0A0F1F]">{student.name}</strong> ({student.email})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/internship-portal"
              className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition"
            >
              My Portal
            </Link>
            <button
              type="button"
              onClick={() => {
                internAuthService.logout();
                window.location.replace("/");
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] px-3 py-1.5 font-semibold text-[#475569] hover:text-red-600 hover:border-red-200 cursor-pointer"
            >
              <HiArrowRightOnRectangle /> Logout
            </button>
          </div>
        </div>

        {submitted ? (
          <div className="mx-auto max-w-2xl rounded-3xl border border-[#DCE5F5] bg-white p-8 sm:p-12 text-center shadow-[0_20px_50px_-24px_rgba(10,15,31,0.14)] space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#10B981]/10 text-[#059669]">
              <HiCheckCircle className="text-4xl" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Application Submitted Successfully!
            </h2>
            <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{formData.name}</strong>! Your application for{" "}
              <strong>{formData.roleApplied}</strong> has been received. We will review
              and contact you at <strong>{formData.email}</strong> within{" "}
              <strong>24–48 working hours</strong>.
            </p>

            <div className="mx-auto max-w-md rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-left text-xs space-y-2">
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">Reference ID</span>
                <span className="font-mono font-bold text-[#0052FF]">{referenceId}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">Role</span>
                <span className="font-semibold text-[#0A0F1F] text-right">{formData.roleApplied}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">Duration &amp; Mode</span>
                <span className="font-semibold text-[#0A0F1F] text-right">
                  {formData.duration} • {formData.workMode.split(" (")[0]}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">Program Type</span>
                <span className="font-semibold text-[#B45309]">Unpaid + Offer Letter &amp; Certificate</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {portalToken && (
                <Link
                  to={`/internship-portal/${portalToken}`}
                  className="nx-btn-primary px-5 py-2.5 text-xs"
                >
                  Open My Intern Portal →
                </Link>
              )}
              <Link to="/internships" className="nx-btn-dark px-5 py-2.5 text-xs">
                Browse More Roles
              </Link>
              <a
                href={`https://wa.me/916361702571?text=${encodeURIComponent(
                  `Hi NexoraLab Technologies, I just applied for the ${formData.roleApplied} (Ref: ${referenceId}). Name: ${formData.name}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#16A34A]/30 bg-[#F0FDF4] px-5 py-2.5 text-xs font-semibold text-[#15803D] hover:bg-[#DCFCE7] transition-colors"
              >
                <FaWhatsapp className="text-sm" />
                <span>Confirm on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sticky Summary Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              {/* Selected Role Preview */}
              <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 shadow-[0_16px_40px_-24px_rgba(10,15,31,0.12)] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.14em] text-[#0052FF]">
                    Selected Track
                  </span>
                  <span className="rounded-md bg-[#FFFBEB] border border-[#F59E0B]/25 px-2 py-0.5 text-[10px] font-mono font-semibold text-[#B45309]">
                    Unpaid
                  </span>
                </div>

                <h2 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk'] leading-snug">
                  {formData.roleApplied}
                </h2>

                {selectedInternRole ? (
                  <>
                    <p className="text-xs leading-relaxed text-[#475569]">
                      {selectedInternRole.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedInternRole.skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[10.5px] font-medium text-[#334155]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2 border-t border-[#F1F5F9] text-[11.5px] text-[#64748B]">
                      <span className="inline-flex items-center gap-1">
                        <HiClock className="text-[#0052FF]" />
                        {formData.duration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <HiMapPin className="text-[#0052FF]" />
                        {formData.workMode.split(" (")[0]}
                      </span>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-[#475569]">
                    Hands-on unpaid internship track with mentorship, offer letter, and certificate.
                  </p>
                )}
              </div>

              {/* Unpaid + Perks Card */}
              <div className="rounded-3xl border border-[#DCE5F5] bg-[#EEF4FF] p-6 space-y-4">
                <p className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.14em] text-[#0A0F1F]">
                  What You Will Receive
                </p>
                <ul className="space-y-3 text-xs text-[#334155]">
                  <li className="flex items-start gap-2.5">
                    <HiDocumentCheck className="text-[#0052FF] text-base shrink-0 mt-0.5" />
                    <span>
                      <strong>Official Offer Letter</strong> (verified PDF) on selection
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <HiCheckBadge className="text-[#5B2EFF] text-base shrink-0 mt-0.5" />
                    <span>
                      <strong>Completion Certificate</strong> after finishing assigned project
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <HiAcademicCap className="text-[#047857] text-base shrink-0 mt-0.5" />
                    <span>
                      <strong>Letter of Recommendation (LoR)</strong> for top performers
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <HiInformationCircle className="text-[#B45309] text-base shrink-0 mt-0.5" />
                    <span>
                      <strong>Stipend Policy:</strong> Strictly <strong>Unpaid</strong> — no fee charged
                    </span>
                  </li>
                </ul>

                <div className="pt-3 border-t border-[#DCE5F5] space-y-1.5 text-[11.5px] text-[#475569]">
                  <p className="font-semibold text-[#0A0F1F]">Need help applying?</p>
                  <a
                    href="mailto:nexoralabtechnologies@gmail.com"
                    className="flex items-center gap-2 hover:text-[#0052FF]"
                  >
                    <HiEnvelope className="text-[#0052FF]" />
                    <span className="truncate">nexoralabtechnologies@gmail.com</span>
                  </a>
                  <a
                    href="https://wa.me/916361702571"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#15803D]"
                  >
                    <FaWhatsapp className="text-[#16A34A]" />
                    <span>+91 63617 02571</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Application Form */}
            <div className="lg:col-span-8 rounded-3xl border border-[#DCE5F5] bg-white p-6 sm:p-10 shadow-[0_20px_50px_-28px_rgba(10,15,31,0.14)]">
              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                {/* Hidden Honeypot */}
                <input
                  type="text"
                  name="_hp"
                  value={formData._hp}
                  onChange={(e) => setFormData({ ...formData, _hp: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Section 1: Personal Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-[#F1F5F9] pb-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0052FF] text-[10px] font-mono font-bold text-white">
                      1
                    </span>
                    <h3 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      Personal Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Kumar"
                        className={inputClass}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Email Address *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@email.com"
                        className={inputClass}
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Phone / WhatsApp Number *</label>
                      <input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className={inputClass}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>City &amp; State *</label>
                      <input
                        value={formData.cityState}
                        onChange={(e) => setFormData({ ...formData, cityState: e.target.value })}
                        placeholder="e.g. Siwan, Bihar"
                        className={inputClass}
                      />
                      {errors.cityState && (
                        <p className="mt-1 text-xs text-red-600">{errors.cityState}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section 2: Academic Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-[#F1F5F9] pb-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0052FF] text-[10px] font-mono font-bold text-white">
                      2
                    </span>
                    <h3 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      Education &amp; Background
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className={labelClass}>College / University / Institute *</label>
                      <input
                        value={formData.college}
                        onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                        placeholder="e.g. IIT Patna / Aryabhatta Knowledge University / Self-Taught"
                        className={inputClass}
                      />
                      {errors.college && (
                        <p className="mt-1 text-xs text-red-600">{errors.college}</p>
                      )}
                    </div>
                    <div>
                      <label className={labelClass}>Degree / Course</label>
                      <select
                        value={formData.degree}
                        onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                        className={inputClass}
                      >
                        {DEGREE_OPTIONS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Current Year / Status</label>
                      <select
                        value={formData.academicYear}
                        onChange={(e) =>
                          setFormData({ ...formData, academicYear: e.target.value })
                        }
                        className={inputClass}
                      >
                        {YEAR_OPTIONS.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 3: Role & Preferences */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-[#F1F5F9] pb-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0052FF] text-[10px] font-mono font-bold text-white">
                      3
                    </span>
                    <h3 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      Role &amp; Internship Preferences
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Select Internship Role *</label>
                      <select
                        value={formData.roleApplied}
                        onChange={(e) =>
                          setFormData({ ...formData, roleApplied: e.target.value })
                        }
                        className={inputClass}
                      >
                        {categoryList.map((cat) => (
                          <optgroup key={cat} label={`── ${cat} (Unpaid Internship) ──`}>
                            {INTERNSHIP_ROLES.filter((r) => r.category === cat).map((r) => (
                              <option key={r.id} value={r.title}>
                                {r.title}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Preferred Duration</label>
                      <select
                        value={formData.duration}
                        onChange={(e) =>
                          setFormData({ ...formData, duration: e.target.value })
                        }
                        className={inputClass}
                      >
                        {INTERNSHIP_DURATIONS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Work Mode</label>
                      <div className="flex w-full items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0A0F1F]">
                        <HiMapPin className="text-[#0052FF] shrink-0" />
                        <span>Remote (Work From Home)</span>
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>When can you start?</label>
                      <select
                        value={formData.availability}
                        onChange={(e) =>
                          setFormData({ ...formData, availability: e.target.value })
                        }
                        className={inputClass}
                      >
                        {AVAILABILITY_OPTIONS.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Skill / Experience Level</label>
                      <select
                        value={formData.experience}
                        onChange={(e) =>
                          setFormData({ ...formData, experience: e.target.value })
                        }
                        className={inputClass}
                      >
                        <option>Beginner / Student</option>
                        <option>Intermediate (Built projects)</option>
                        <option>0–1 Year</option>
                        <option>1–3 Years</option>
                        <option>3+ Years</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 4: Links, Resume & Motivation */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-[#F1F5F9] pb-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0052FF] text-[10px] font-mono font-bold text-white">
                      4
                    </span>
                    <h3 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      Portfolio, Resume &amp; Note
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>GitHub / Portfolio / Behance URL</label>
                      <input
                        value={formData.portfolioUrl}
                        onChange={(e) =>
                          setFormData({ ...formData, portfolioUrl: e.target.value })
                        }
                        placeholder="https://github.com/username"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>LinkedIn Profile URL</label>
                      <input
                        value={formData.linkedinUrl}
                        onChange={(e) =>
                          setFormData({ ...formData, linkedinUrl: e.target.value })
                        }
                        placeholder="https://linkedin.com/in/username"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Upload Resume / CV <span className="text-red-500">*</span>{" "}
                      <span className="font-normal text-[#64748B]">
                        (Required — PDF, DOC, DOCX • Max 5MB)
                      </span>
                    </label>
                    <label
                      className={`flex cursor-pointer flex-col sm:flex-row items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed px-5 py-6 text-xs font-medium transition ${
                        formData.resumeUrl
                          ? "border-emerald-400 bg-emerald-50/70 text-emerald-700"
                          : errors.resume
                          ? "border-red-400 bg-red-50/50 text-red-700"
                          : "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569] hover:border-[#0052FF] hover:bg-[#EEF4FF]/50 hover:text-[#0052FF]"
                      }`}
                    >
                      {formData.resumeUrl ? (
                        <HiCheckCircle className="text-2xl text-emerald-600 shrink-0" />
                      ) : (
                        <HiDocumentArrowUp className="text-2xl text-[#0052FF] shrink-0" />
                      )}
                      <span>
                        {uploading
                          ? "Uploading resume..."
                          : resumeName && formData.resumeUrl
                          ? `Uploaded: ${resumeName} (Click to replace)`
                          : "Click to upload your resume (Required)"}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        required
                        onChange={handleFile}
                        className="hidden"
                      />
                    </label>
                    {errors.resume && (
                      <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.resume}</p>
                    )}
                  </div>

                  <div>
                    <label className={labelClass}>
                      Tell us about yourself &amp; why you want this internship
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Mention your key skills, tools you know, or any project you built..."
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Mandatory Unpaid Acknowledgement */}
                <div className="rounded-2xl border border-[#F59E0B]/35 bg-[#FFFBEB] p-4">
                  <label className="flex items-start gap-3 cursor-pointer text-xs text-[#78350F] leading-relaxed">
                    <input
                      type="checkbox"
                      checked={formData.agreedUnpaid}
                      onChange={(e) =>
                        setFormData({ ...formData, agreedUnpaid: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-[#D97706] accent-[#0052FF] cursor-pointer shrink-0"
                    />
                    <span>
                      I understand that this is an <strong>unpaid, learning-focused internship</strong>{" "}
                      (zero fee charged). Upon selection I will receive an official{" "}
                      <strong>Offer Letter</strong>, and after successfully completing the
                      assigned project &amp; duration I will receive a verified{" "}
                      <strong>Completion Certificate</strong>. *
                    </span>
                  </label>
                  {errors.agreedUnpaid && (
                    <p className="mt-2 text-xs font-semibold text-red-600 pl-7">
                      {errors.agreedUnpaid}
                    </p>
                  )}
                </div>

                {errors.submit && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
                    {errors.submit}
                  </p>
                )}

                <div className="space-y-2">
                  <button
                    type="submit"
                    disabled={submitting || uploading || !formData.resumeUrl}
                    className="nx-btn-primary w-full py-4 text-sm font-bold disabled:opacity-55 disabled:cursor-not-allowed"
                  >
                    <span>
                      {submitting
                        ? "Submitting Application..."
                        : uploading
                        ? "Uploading Resume..."
                        : "Submit Internship Application"}
                    </span>
                    <HiArrowRight className="text-sm" />
                  </button>
                  {!formData.resumeUrl && !uploading && (
                    <p className="text-center text-[11.5px] font-medium text-amber-700">
                      Please upload your resume (PDF, DOC, or DOCX) above to enable form submission.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}
        </>
        )}
      </div>
    </div>
  );
};

export default InternshipApplyPage;
