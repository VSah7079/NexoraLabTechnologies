import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import {
  HiCheckCircle,
  HiDocumentCheck,
  HiCheckBadge,
  HiClipboardDocumentList,
  HiPrinter,
  HiXMark,
  HiArrowTopRightOnSquare,
  HiClock,
  HiAcademicCap,
  HiEnvelope,
  HiPlus,
  HiArrowRightOnRectangle,
  HiUser,
  HiLink,
  HiDocumentText,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import SEO from "@/components/common/SEO";
import {
  internAuthService,
  type InternStudent,
} from "@/services/internAuth.service";
import InternshipAuthGate from "./InternshipAuthGate";
import {
  OfferLetterDocument,
  CertificateDocument,
  type InternshipDocData,
} from "@/pages/Admin/InternshipDocumentTemplates";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

interface PortalData {
  id?: string;
  portalToken?: string;
  name: string;
  email: string;
  phone?: string;
  college?: string;
  degree?: string;
  cityState?: string;
  availability?: string;
  experience?: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
  resumeUrl?: string;
  motivation?: string;
  unpaidAck?: boolean;
  role: string;
  duration: string;
  startDate?: string;
  endDate?: string;
  offerId?: string;
  customNote?: string;
  stage: "new" | "accepted" | "project_assigned" | "project_submitted" | "certified";
  submittedAt: string;
  acceptedAt?: string | null;
  project?: {
    title: string;
    description?: string;
    deliverables?: string;
    deadline?: string;
    refUrl?: string;
    assignedAt?: string;
    submittedAt?: string;
    githubUrl?: string;
    liveUrl?: string;
    submissionNotes?: string;
    submissionStatus?: "pending" | "submitted";
  } | null;
  certificate?: {
    certId: string;
    role: string;
    duration: string;
    startDate: string;
    endDate: string;
    issueDate: string;
    college?: string;
    degree?: string;
    signatoryName?: string;
    signatoryTitle?: string;
    customNote?: string;
    issuedAt?: string;
  } | null;
  signatoryName?: string;
  signatoryTitle?: string;
}

const STAGE_ORDER = ["new", "accepted", "project_assigned", "project_submitted", "certified"] as const;

const InternshipPortalPage: React.FC = () => {
  const { token } = useParams();
  const location = useLocation();
  const justApplied = Boolean((location.state as { justApplied?: boolean } | null)?.justApplied);

  const isTokenMode = Boolean(token);
  const [student, setStudent] = useState<InternStudent | null>(() =>
    internAuthService.isLoggedIn() ? internAuthService.getStudent() : null
  );
  const [applications, setApplications] = useState<PortalData[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Project submission form state
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [submissionNotes, setSubmissionNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState("");
  const [submitErr, setSubmitErr] = useState("");

  // Document viewer modal
  const [docModal, setDocModal] = useState<"offer" | "certificate" | null>(null);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const loadByToken = useCallback(async (tok: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE_URL}/internships/portal/${encodeURIComponent(tok)}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.message || "Invalid or expired portal link.");
        setApplications([]);
      } else {
        setApplications([json.data]);
        setActiveIdx(0);
      }
    } catch {
      setError("Could not connect to server. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadLoggedInPortal = useCallback(async () => {
    if (!internAuthService.isLoggedIn()) {
      setLoading(false);
      setStudent(null);
      setApplications([]);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const json = await internAuthService.getMe();
      setStudent(json.student);
      setApplications(json.applications || []);
      setActiveIdx(0);
    } catch (err: unknown) {
      if (err instanceof Error && err.message === "SESSION_EXPIRED") {
        setStudent(null);
        setApplications([]);
      } else {
        setError(err instanceof Error ? err.message : "Failed to load portal.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      loadByToken(token);
    } else {
      loadLoggedInPortal();
    }
  }, [token, loadByToken, loadLoggedInPortal]);

  const data = applications[activeIdx] || null;

  useEffect(() => {
    setGithubUrl(data?.project?.githubUrl || "");
    setLiveUrl(data?.project?.liveUrl || "");
    setSubmissionNotes(data?.project?.submissionNotes || "");
    setSubmitMsg("");
    setSubmitErr("");
  }, [data?.id, data?.portalToken, data?.project?.githubUrl, data?.project?.liveUrl, data?.project?.submissionNotes]);

  const stageIndex = data ? STAGE_ORDER.indexOf(data.stage) : 0;

  const docData: InternshipDocData | null = useMemo(() => {
    if (!data || !docModal) return null;
    if (docModal === "offer") {
      return {
        docType: "offer",
        docId: data.offerId || "NXL/OFF/2026",
        internName: data.name,
        email: data.email,
        phone: data.phone || "",
        cityState: data.cityState || "",
        college: data.college || "",
        degree: data.degree || "",
        role: data.role,
        duration: data.duration,
        startDate: data.startDate || data.acceptedAt || data.submittedAt,
        endDate: data.endDate || data.startDate || data.submittedAt,
        issueDate: data.acceptedAt || data.submittedAt,
        signatoryName: data.signatoryName || "Vikram Sah",
        signatoryTitle: data.signatoryTitle || "Founder & Director",
        customNote: data.customNote || "",
        showSeal: true,
        showSignature: true,
      };
    }
    const c = data.certificate;
    if (!c) return null;
    return {
      docType: "certificate",
      docId: c.certId,
      internName: data.name,
      email: data.email,
      phone: data.phone || "",
      cityState: data.cityState || "",
      college: c.college || data.college || "",
      degree: c.degree || data.degree || "",
      role: c.role || data.role,
      duration: c.duration || data.duration,
      startDate: c.startDate,
      endDate: c.endDate,
      issueDate: c.issueDate,
      signatoryName: c.signatoryName || "Vikram Sah",
      signatoryTitle: c.signatoryTitle || "Founder & Director",
      customNote: c.customNote || "",
      showSeal: true,
      showSignature: true,
    };
  }, [data, docModal]);

  const previewScale = useMemo(() => {
    if (!docModal) return 0.7;
    const docPxW = docModal === "certificate" ? 1122 : 794;
    const availW = Math.max(260, viewportWidth - 48);
    const maxScale = docModal === "certificate" ? 0.78 : 0.85;
    return Math.min(maxScale, Math.max(0.28, Number((availW / docPxW).toFixed(2))));
  }, [docModal, viewportWidth]);

  const handlePrint = () => {
    if (!docModal || !data) return;
    const isLandscape = docModal === "certificate";
    const styleId = "nx-dynamic-print-page";
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@page { size: A4 ${isLandscape ? "landscape" : "portrait"}; margin: 0; }`;
    document.title = `${
      docModal === "offer" ? "Offer_Letter" : "Certificate"
    }_${data.name.replace(/\s+/g, "_")}`;
    window.print();
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetToken = token || data?.portalToken;
    if (!targetToken) return;
    setSubmitErr("");
    setSubmitMsg("");
    if (!githubUrl.trim()) {
      setSubmitErr("Please enter your GitHub repo or Google Drive link.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(
        `${API_BASE_URL}/internships/portal/${encodeURIComponent(targetToken)}/submit-project`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            githubUrl: githubUrl.trim(),
            liveUrl: liveUrl.trim(),
            submissionNotes: submissionNotes.trim(),
            portalBaseUrl: window.location.origin,
          }),
        }
      );
      const json = await res.json();
      if (!res.ok || !json.success) {
        setSubmitErr(json.message || "Could not submit project.");
      } else {
        setApplications((prev) =>
          prev.map((it, idx) => (idx === activeIdx ? json.data : it))
        );
        setSubmitMsg(
          json.emailResult?.sent
            ? "Project submitted! A confirmation email has been sent to your inbox."
            : "Project submitted successfully! Our team has received your work for review."
        );
      }
    } catch {
      setSubmitErr("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const steps = [
    { label: "Applied", done: stageIndex >= 0 },
    { label: "Offer Letter", done: stageIndex >= 1 },
    { label: "Project Assigned", done: stageIndex >= 2 },
    { label: "Project Submitted", done: stageIndex >= 3 },
    { label: "Certificate Ready", done: stageIndex >= 4 },
  ];

  return (
    <div className="min-h-screen bg-[#F6F8FC] pt-28 pb-20">
      <SEO
        title="Internship Portal — NexoraLab Technologies"
        description="Track your NexoraLab internship status, view all your submitted details, download your signed Offer Letter, submit your project, and download your verified Completion Certificate."
        robots="noindex, nofollow"
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
        {loading ? (
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-14 text-center text-sm text-[#64748B]">
            Loading your internship portal...
          </div>
        ) : !isTokenMode && !student ? (
          <InternshipAuthGate
            defaultMode="login"
            heading="Student Portal Login"
            subheading="Log in with your registered email and password to view your submitted application details, Offer Letter, project tasks, and Completion Certificate."
            onSuccess={() => {
              loadLoggedInPortal();
            }}
          />
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-white p-12 text-center space-y-4">
            <h1 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Portal Link Not Found
            </h1>
            <p className="text-sm text-[#64748B] max-w-md mx-auto">{error}</p>
            <Link to="/internships" className="nx-btn-primary inline-flex">
              Explore Internships
            </Link>
          </div>
        ) : !data ? (
          <div className="rounded-3xl border border-[#DCE5F5] bg-white p-12 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#0052FF]">
              <HiAcademicCap className="text-3xl" />
            </div>
            <h1 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Welcome, {student?.name}!
            </h1>
            <p className="text-sm text-[#64748B] max-w-md mx-auto">
              Your account is active, and you haven&apos;t submitted an internship application yet.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to="/internships/apply" className="nx-btn-primary px-6 py-3 text-sm">
                <HiPlus /> Apply for an Internship
              </Link>
              <button
                onClick={() => {
                  internAuthService.logout();
                  setStudent(null);
                }}
                className="rounded-xl border border-[#CBD5E1] px-5 py-3 text-xs font-semibold text-[#475569] cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <>
            {justApplied && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800 flex items-center gap-2.5">
                <HiCheckCircle className="text-xl shrink-0 text-emerald-600" />
                <span>
                  Application submitted successfully! All your details are saved below — we will review and email your Offer Letter within 24–48 hours.
                </span>
              </div>
            )}

            {/* Account Toolbar (when logged in) */}
            {!isTokenMode && student && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE5F5] bg-white px-5 py-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0052FF]">
                    <HiUser />
                  </span>
                  <div>
                    <div className="font-bold text-[#0A0F1F]">{student.name}</div>
                    <div className="text-[11px] text-[#64748B]">{student.email}</div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to="/internships/apply"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#EEF4FF] px-3 py-1.5 font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition"
                  >
                    <HiPlus /> Apply Another Role
                  </Link>
                  <button
                    onClick={() => {
                      internAuthService.logout();
                      setStudent(null);
                      setApplications([]);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] px-3 py-1.5 font-semibold text-[#475569] hover:text-red-600 hover:border-red-200 cursor-pointer"
                  >
                    <HiArrowRightOnRectangle /> Logout
                  </button>
                </div>
              </div>
            )}

            {/* Multiple Applications Tabs */}
            {applications.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {applications.map((app, idx) => (
                  <button
                    key={app.id || idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      idx === activeIdx
                        ? "border-[#0052FF] bg-[#0052FF] text-white"
                        : "border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0052FF]"
                    }`}
                  >
                    {app.role}
                  </button>
                ))}
              </div>
            )}

            {/* Welcome Header */}
            <div
              className="rounded-3xl p-6 sm:p-8 text-white shadow-lg"
              style={{
                background: "linear-gradient(125deg, #0A1B4D 0%, #0052FF 55%, #5B2EFF 100%)",
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10.5px] font-mono font-semibold uppercase tracking-[0.14em] text-[#FDE68A]">
                    <HiAcademicCap className="text-sm" />
                    <span>NexoraLab Intern Portal</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk']">
                    Welcome, {data.name}!
                  </h1>
                  <p className="text-sm text-white/85">
                    {data.role} • {data.duration} • 100% Remote (Unpaid)
                  </p>
                </div>

                <div className="rounded-2xl bg-white/12 border border-white/20 px-4 py-2.5 text-left sm:text-right shrink-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-white/75">
                    {data.offerId ? "Offer Ref ID" : "Application Status"}
                  </div>
                  <div className="text-sm font-mono font-bold text-[#FDE68A]">
                    {data.offerId || "Under Review"}
                  </div>
                </div>
              </div>

              {/* Progress Stepper */}
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {steps.map((s, idx) => (
                  <div
                    key={s.label}
                    className={`rounded-xl px-3 py-2.5 text-[11px] font-semibold flex items-center gap-2 ${
                      s.done
                        ? "bg-white text-[#0A1B4D]"
                        : "bg-white/10 text-white/70 border border-white/15"
                    }`}
                  >
                    <HiCheckCircle
                      className={`text-base shrink-0 ${s.done ? "text-emerald-600" : "text-white/40"}`}
                    />
                    <span className="truncate">
                      {idx + 1}. {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Proper Full Submitted Application Details Card */}
            <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF2F6] pb-3.5">
                <div>
                  <h2 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    Your Submitted Internship Details
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Applied on{" "}
                    {new Date(data.submittedAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <span className="rounded-full bg-[#FFFBEB] border border-[#F59E0B]/30 px-3 py-1 text-[11px] font-mono font-semibold text-[#B45309]">
                  Unpaid • 100% Remote
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                {[
                  { label: "Full Name", value: data.name },
                  { label: "Email Address", value: data.email },
                  { label: "Phone / WhatsApp", value: data.phone || "—" },
                  { label: "City & State", value: data.cityState || "—" },
                  { label: "College / University", value: data.college || "—" },
                  { label: "Degree & Year", value: data.degree || "—" },
                  { label: "Applied Role", value: data.role },
                  { label: "Preferred Duration", value: data.duration },
                  { label: "Availability", value: data.availability || "Immediate" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#64748B]">
                      {row.label}
                    </div>
                    <div className="mt-1 font-semibold text-[#0A0F1F] break-words">
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>

              {(data.portfolioUrl || data.linkedinUrl || data.resumeUrl || data.motivation) && (
                <div className="pt-2 space-y-3">
                  <div className="flex flex-wrap gap-2.5 text-xs">
                    {data.portfolioUrl && (
                      <a
                        href={data.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5F5] bg-[#EEF4FF] px-3.5 py-2 font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition"
                      >
                        <HiLink /> GitHub / Portfolio
                      </a>
                    )}
                    {data.linkedinUrl && (
                      <a
                        href={data.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5F5] bg-[#F8FAFC] px-3.5 py-2 font-semibold text-[#0A1B4D] hover:border-[#0052FF] transition"
                      >
                        <HiArrowTopRightOnSquare /> LinkedIn
                      </a>
                    )}
                    {data.resumeUrl && data.resumeUrl.startsWith("http") && (
                      <a
                        href={data.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 font-semibold text-[#5B2EFF] hover:bg-[#5B2EFF] hover:text-white transition"
                      >
                        <HiDocumentText /> View Uploaded Resume
                      </a>
                    )}
                  </div>
                  {data.motivation && (
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs text-[#334155]">
                      <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#64748B] mb-1">
                        Your Note / Statement
                      </div>
                      <p className="leading-relaxed">{data.motivation}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Documents Row: Offer Letter + Certificate */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#0052FF]">
                      <HiDocumentCheck className="text-2xl" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[10.5px] font-semibold ${
                        stageIndex >= 1
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {stageIndex >= 1 ? "Ready to Download" : "Under Review"}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    Official Offer Letter
                  </h2>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {stageIndex >= 1
                      ? `Signed Offer Letter with official company seal & signature (${data.offerId}).`
                      : "Your application is being reviewed. Once accepted, your signed Offer Letter unlocks here."}
                  </p>
                </div>

                <button
                  disabled={stageIndex < 1}
                  onClick={() => setDocModal("offer")}
                  className="nx-btn-primary w-full py-3 text-xs disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  <HiPrinter className="text-sm" />
                  <span>
                    {stageIndex >= 1 ? "View & Download Offer Letter (PDF)" : "Pending Selection"}
                  </span>
                </button>
              </div>

              <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-[#5B2EFF]">
                      <HiCheckBadge className="text-2xl" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[10.5px] font-semibold ${
                        data.certificate
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-slate-100 text-slate-600 border border-slate-200"
                      }`}
                    >
                      {data.certificate ? "Unlocked" : "Locked"}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    Completion Certificate
                  </h2>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {data.certificate
                      ? `Congratulations! Verified Certificate ID: ${data.certificate.certId}.`
                      : "Submit your assigned project and once reviewed by our team, your verified certificate unlocks here."}
                  </p>
                </div>

                <button
                  disabled={!data.certificate}
                  onClick={() => setDocModal("certificate")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A1B4D] py-3 text-xs font-semibold text-white hover:bg-[#5B2EFF] transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <HiCheckBadge className="text-sm" />
                  <span>
                    {data.certificate ? "View & Download Certificate (PDF)" : "Complete Project First"}
                  </span>
                </button>
              </div>
            </div>

            {/* Assigned Project & Submission Section */}
            <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF2F6] pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFDF5] border border-[#FDE68A] text-[#B45309]">
                    <HiClipboardDocumentList className="text-xl" />
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      Assigned Internship Project
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Complete and submit your work below to receive your Certificate.
                    </p>
                  </div>
                </div>
                {data.project?.deadline && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
                    <HiClock /> Deadline: {new Date(data.project.deadline).toLocaleDateString("en-IN")}
                  </span>
                )}
              </div>

              {!data.project ? (
                <p className="text-sm text-[#64748B] py-4">
                  No project has been assigned yet. You will receive an email notification as soon as your mentor assigns your project.
                </p>
              ) : (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-3">
                    <h3 className="text-base font-bold text-[#0A1B4D] font-['Space_Grotesk']">
                      {data.project.title}
                    </h3>
                    {data.project.description && (
                      <p className="text-sm text-[#334155] whitespace-pre-line leading-relaxed">
                        {data.project.description}
                      </p>
                    )}
                    {data.project.deliverables && (
                      <div className="pt-2 border-t border-[#E2E8F0]">
                        <div className="text-[11px] font-mono font-bold uppercase tracking-[0.1em] text-[#0052FF] mb-1">
                          Deliverables
                        </div>
                        <p className="text-xs text-[#334155] whitespace-pre-line">
                          {data.project.deliverables}
                        </p>
                      </div>
                    )}
                    {data.project.refUrl && (
                      <a
                        href={data.project.refUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0052FF] hover:underline pt-1"
                      >
                        <HiArrowTopRightOnSquare /> Open Reference / Assets
                      </a>
                    )}
                  </div>

                  <form onSubmit={handleProjectSubmit} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#0A0F1F]">
                        {data.project.submissionStatus === "submitted"
                          ? "Update Your Project Submission"
                          : "Submit Your Completed Project"}
                      </h4>
                      {data.project.submissionStatus === "submitted" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-semibold text-emerald-700">
                          <HiCheckCircle /> Submitted
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                          GitHub Repo / Google Drive Link *
                        </label>
                        <input
                          value={githubUrl}
                          onChange={(e) => setGithubUrl(e.target.value)}
                          placeholder="https://github.com/username/project"
                          className="w-full rounded-xl border border-[#CBD5E1] px-4 py-2.5 text-sm outline-none focus:border-[#0052FF]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                          Live Demo / Video Link (Optional)
                        </label>
                        <input
                          value={liveUrl}
                          onChange={(e) => setLiveUrl(e.target.value)}
                          placeholder="https://your-demo.vercel.app"
                          className="w-full rounded-xl border border-[#CBD5E1] px-4 py-2.5 text-sm outline-none focus:border-[#0052FF]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0A0F1F] mb-1.5">
                        Notes / What You Built
                      </label>
                      <textarea
                        rows={3}
                        value={submissionNotes}
                        onChange={(e) => setSubmissionNotes(e.target.value)}
                        placeholder="Share summary, tech stack used, or screenshots link..."
                        className="w-full rounded-xl border border-[#CBD5E1] px-4 py-2.5 text-sm outline-none focus:border-[#0052FF]"
                      />
                    </div>

                    {submitErr && <p className="text-xs font-semibold text-red-600">{submitErr}</p>}
                    {submitMsg && (
                      <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-700">
                        {submitMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="nx-btn-primary px-6 py-3 text-sm disabled:opacity-60"
                    >
                      {submitting
                        ? "Submitting..."
                        : data.project.submissionStatus === "submitted"
                        ? "Resubmit Project"
                        : "Submit Completed Project"}
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Support Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-4 text-xs text-[#475569]">
              <span>Need help with your internship, offer letter, or project?</span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="mailto:nexoralabtechnologies@gmail.com"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0052FF] hover:underline"
                >
                  <HiEnvelope /> nexoralabtechnologies@gmail.com
                </a>
                <a
                  href="https://wa.me/916361702571"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 hover:underline"
                >
                  <FaWhatsapp /> +91 63617 02571
                </a>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Document Viewer / PDF Export Modal */}
      {docModal && docData && (
        <div className="fixed inset-0 z-[10060] flex flex-col bg-[#0F172A]/90 backdrop-blur-sm">
          <div className="nx-no-print flex flex-wrap items-center justify-between gap-3 bg-[#0A0F1F] px-5 py-3 text-white border-b border-white/10">
            <div className="text-sm font-bold font-['Space_Grotesk']">
              {docModal === "offer" ? "Official Offer Letter" : "Verified Completion Certificate"} —{" "}
              <span className="font-mono text-xs text-[#FDE68A]">{docData.docId}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0052FF] px-4 py-2 text-xs font-bold text-white hover:bg-[#00B8FF] transition cursor-pointer"
              >
                <HiPrinter /> Download / Print PDF
              </button>
              <button
                onClick={() => setDocModal(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-red-500/80 cursor-pointer"
                aria-label="Close"
              >
                <HiXMark className="text-lg" />
              </button>
            </div>
          </div>

          <div className="nx-print-stage flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start lg:items-center">
            <div className="origin-top lg:origin-center shrink-0" style={{ transform: `scale(${previewScale})` }}>
              {docModal === "offer" ? (
                <OfferLetterDocument data={docData} />
              ) : (
                <CertificateDocument data={docData} />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InternshipPortalPage;
