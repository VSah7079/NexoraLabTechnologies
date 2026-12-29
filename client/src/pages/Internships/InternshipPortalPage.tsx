import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import {
  HiSquares2X2,
  HiUser,
  HiDocumentCheck,
  HiClipboardDocumentList,
  HiCheckBadge,
  HiQuestionMarkCircle,
  HiCheckCircle,
  HiPrinter,
  HiXMark,
  HiArrowTopRightOnSquare,
  HiClock,
  HiAcademicCap,
  HiEnvelope,
  HiPlus,
  HiArrowRightOnRectangle,
  HiLink,
  HiDocumentText,
  HiGlobeAlt,
  HiArrowRight,
  HiLockClosed,
  HiMagnifyingGlassPlus,
  HiMagnifyingGlassMinus,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import SEO from "@/components/common/SEO";
import Logo from "@/layouts/Navbar/Logo";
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

type DashboardTab =
  | "overview"
  | "application"
  | "offer"
  | "project"
  | "certificate"
  | "support";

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
    pdfUrl?: string;
    pdfName?: string;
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

const STAGE_ORDER = [
  "new",
  "accepted",
  "project_assigned",
  "project_submitted",
  "certified",
] as const;

const InternshipPortalPage: React.FC = () => {
  const { token } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const justApplied = Boolean(
    (location.state as { justApplied?: boolean } | null)?.justApplied
  );

  const isTokenMode = Boolean(token);
  const [student, setStudent] = useState<InternStudent | null>(() =>
    internAuthService.isLoggedIn() ? internAuthService.getStudent() : null
  );
  const [applications, setApplications] = useState<PortalData[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Project submission state
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [submissionNotes, setSubmissionNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState("");
  const [submitErr, setSubmitErr] = useState("");

  // Document PDF viewer modal
  const [docModal, setDocModal] = useState<"offer" | "certificate" | null>(null);
  const [customZoom, setCustomZoom] = useState<number | null>(null);
  const [viewportSize, setViewportSize] = useState<{ w: number; h: number }>(() =>
    typeof window !== "undefined"
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1280, h: 800 }
  );

  useEffect(() => {
    const onResize = () =>
      setViewportSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleLogout = () => {
    internAuthService.logout();
    setStudent(null);
    setApplications([]);
    setActiveTab("overview");
    navigate("/", { replace: true });
  };

  const loadByToken = useCallback(async (tok: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${API_BASE_URL}/internships/portal/${encodeURIComponent(tok)}`
      );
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
  }, [
    data?.id,
    data?.portalToken,
    data?.project?.githubUrl,
    data?.project?.liveUrl,
    data?.project?.submissionNotes,
  ]);

  const stageIndex = data ? STAGE_ORDER.indexOf(data.stage) : 0;
  const offerReady = stageIndex >= 1;
  const projectAssigned = Boolean(data?.project?.title);
  const projectSubmitted = data?.project?.submissionStatus === "submitted";
  const certReady = Boolean(data?.certificate);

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

  const docDims = useMemo(() => {
    return docModal === "certificate"
      ? { w: 1122, h: 794 }
      : { w: 794, h: 1122 };
  }, [docModal]);

  const fitScale = useMemo(() => {
    if (!docModal) return 0.6;
    const availW = Math.max(260, viewportSize.w - 48);
    const availH = Math.max(320, viewportSize.h - 120);
    const maxScale = docModal === "certificate" ? 0.88 : 0.9;
    const s = Math.min(availW / docDims.w, availH / docDims.h);
    return Math.min(maxScale, Math.max(0.28, Number(s.toFixed(2))));
  }, [docModal, viewportSize, docDims]);

  const previewScale = customZoom ?? fitScale;
  const zoomOut = () =>
    setCustomZoom(Math.max(0.3, Number((previewScale - 0.1).toFixed(2))));
  const zoomIn = () =>
    setCustomZoom(Math.min(1.6, Number((previewScale + 0.1).toFixed(2))));
  const zoomFit = () => setCustomZoom(null);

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
        `${API_BASE_URL}/internships/portal/${encodeURIComponent(
          targetToken
        )}/submit-project`,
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
            ? "Project submitted! Confirmation email sent to your inbox."
            : "Project submitted successfully! Our team has received your work."
        );
      }
    } catch {
      setSubmitErr("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const navItems: {
    id: DashboardTab;
    label: string;
    icon: React.ElementType;
    done?: boolean;
    badge?: string;
  }[] = [
    { id: "overview", label: "Overview", icon: HiSquares2X2 },
    { id: "application", label: "My Details", icon: HiUser, done: Boolean(data) },
    {
      id: "offer",
      label: "Offer Letter",
      icon: HiDocumentCheck,
      done: offerReady,
      badge: offerReady ? "Ready" : undefined,
    },
    {
      id: "project",
      label: "Project Task",
      icon: HiClipboardDocumentList,
      done: projectSubmitted,
      badge: projectSubmitted ? "Done" : projectAssigned ? "New" : undefined,
    },
    {
      id: "certificate",
      label: "Certificate",
      icon: HiCheckBadge,
      done: certReady,
      badge: certReady ? "Ready" : undefined,
    },
    { id: "support", label: "Help & Support", icon: HiQuestionMarkCircle },
  ];

  const steps = [
    { label: "Applied", done: true },
    { label: "Offer Letter", done: offerReady },
    { label: "Project Assigned", done: projectAssigned },
    { label: "Project Submitted", done: projectSubmitted || certReady },
    { label: "Certificate", done: certReady },
  ];

  // Unauthenticated / Loading / Error Views (Standalone — No Website Navbar/Footer)
  if (loading || (!isTokenMode && !student) || error || !data) {
    return (
      <div className="min-h-screen bg-[#F4F7FC] flex flex-col">
        <SEO
          title="Student Dashboard — NexoraLab Technologies"
          description="Log in to your NexoraLab Student Internship Dashboard to view details, download your Offer Letter, submit projects, and download your Certificate."
          robots="noindex, nofollow"
        />
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#DCE5F5] bg-white px-4 sm:px-8 h-16">
          <Logo size="sm" variant="light" />
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5F5] bg-[#F4F7FF] px-3.5 py-2 text-xs font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition"
            >
              <HiGlobeAlt className="text-sm" />
              <span>Return to Website</span>
            </Link>
            {student && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white transition cursor-pointer"
              >
                <HiArrowRightOnRectangle className="text-sm" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10">
          <div className="w-full max-w-5xl">
          {loading ? (
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-14 text-center text-sm text-[#64748B]">
              Loading your student dashboard...
            </div>
          ) : !isTokenMode && !student ? (
            <InternshipAuthGate
              defaultMode="login"
              heading="Student Dashboard Login"
              subheading="Log in with your verified email and password to access your complete internship dashboard, Offer Letter, project tasks, and Certificate."
              onSuccess={() => loadLoggedInPortal()}
            />
          ) : error ? (
            <div className="rounded-3xl border border-red-200 bg-white p-12 text-center space-y-4">
              <h1 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                Portal Link Not Found
              </h1>
              <p className="text-sm text-[#64748B] max-w-md mx-auto">{error}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/internships" className="nx-btn-primary inline-flex">
                  Explore Internships
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-xs font-semibold text-[#334155] hover:border-[#0052FF] hover:text-[#0052FF]"
                >
                  <HiGlobeAlt /> Return to Website
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-[#DCE5F5] bg-white p-12 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#0052FF]">
                <HiAcademicCap className="text-3xl" />
              </div>
              <h1 className="text-2xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                Welcome, {student?.name}!
              </h1>
              <p className="text-sm text-[#64748B] max-w-md mx-auto">
                Your verified account is active. Apply for your preferred unpaid remote internship role to unlock your dashboard.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link to="/internships/apply" className="nx-btn-primary px-6 py-3 text-sm">
                  <HiPlus /> Apply for an Internship
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5F5] bg-[#F4F7FF] px-5 py-3 text-xs font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition"
                >
                  <HiGlobeAlt /> Return to Website
                </Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white transition cursor-pointer"
                >
                  <HiArrowRightOnRectangle /> Logout
                </button>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F7FC] flex flex-col lg:flex-row">
      <SEO
        title="Student Dashboard — NexoraLab Technologies"
        description="Track your NexoraLab internship progress, view submitted details, download Offer Letter PDF, submit project, and claim your verified Completion Certificate."
        robots="noindex, nofollow"
      />

      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-[270px] shrink-0 flex-col border-r border-[#DCE5F5] bg-white sticky top-0 h-screen overflow-y-auto">
        {/* Brand + Profile Card */}
        <div className="p-5 border-b border-[#EEF2F6] space-y-4">
          <div className="flex items-center justify-between">
            <Logo size="sm" variant="light" />
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#E6ECF5] bg-[#F8FAFC] p-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm"
              style={{
                background: certReady
                  ? "linear-gradient(135deg, #059669 0%, #10B981 100%)"
                  : "linear-gradient(135deg, #0A1B4D 0%, #0052FF 100%)",
              }}
            >
              {(student?.name || data.name || "S").charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[13px] font-bold text-[#0A0F1F] truncate font-['Space_Grotesk']">
                  {student?.name || data.name}
                </span>
                <HiCheckCircle className="text-emerald-600 text-sm shrink-0" />
              </div>
              <div className="text-[10.5px] text-[#64748B] truncate">
                {student?.email || data.email}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3.5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#0052FF] text-white shadow-[0_8px_20px_-10px_rgba(0,82,255,0.65)]"
                    : "text-[#334155] hover:bg-[#F4F7FF] hover:text-[#0052FF]"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="text-base shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9.5px] font-mono font-bold ${
                      active
                        ? "bg-white/20 text-white"
                        : item.done
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-sky-50 text-sky-700"
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : item.done ? (
                  <HiCheckCircle
                    className={`text-sm shrink-0 ${active ? "text-white" : "text-emerald-500"}`}
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions + Logout */}
        <div className="p-4 border-t border-[#EEF2F6] space-y-2 bg-[#F8FAFC]">
          <Link
            to="/internships/apply"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#EEF4FF] border border-[#D8E4FA] py-2.5 text-xs font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition"
          >
            <HiPlus /> Apply New Role
          </Link>
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white py-2.5 text-xs font-semibold text-[#334155] hover:border-[#0052FF] hover:text-[#0052FF] transition"
          >
            <HiGlobeAlt className="text-sm" /> Return to Website
          </Link>
          {student ? (
            <button
              onClick={handleLogout}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 py-2.5 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white transition cursor-pointer"
            >
              <HiArrowRightOnRectangle className="text-sm" /> Logout
            </button>
          ) : (
            <Link
              to="/internship-portal"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0A1B4D] py-2.5 text-xs font-bold text-white"
            >
              Student Login
            </Link>
          )}
        </div>
      </aside>

      {/* Main Dashboard Workspace */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Desktop Clean Top Bar (No Website Navbar) */}
        <header className="hidden lg:flex sticky top-0 z-20 h-16 items-center justify-between gap-4 border-b border-[#DCE5F5] bg-white/95 backdrop-blur-md px-8">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#0052FF] bg-[#EEF4FF] border border-[#D8E4FA] px-2.5 py-1 rounded-full shrink-0">
              Student Dashboard
            </span>
            <span className="text-sm font-bold text-[#0A0F1F] truncate font-['Space_Grotesk']">
              {navItems.find((i) => i.id === activeTab)?.label || "Overview"}
            </span>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] hover:border-[#0052FF] hover:text-[#0052FF] transition"
            >
              <HiGlobeAlt className="text-sm" />
              <span>Return to Website</span>
            </Link>
            {student && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white transition cursor-pointer"
              >
                <HiArrowRightOnRectangle className="text-sm" />
                <span>Logout</span>
              </button>
            )}
          </div>
        </header>

        {/* Mobile/Tablet Header + Scrollable Tab Bar */}
        <div className="lg:hidden sticky top-0 z-20 bg-white border-b border-[#DCE5F5] px-4 pt-3 pb-2 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0052FF] text-sm font-bold text-white">
                {(student?.name || data.name || "S").charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#0A0F1F] truncate">
                  {student?.name || data.name}
                </div>
                <div className="text-[11px] text-[#64748B] truncate">{data.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Link
                to="/"
                className="inline-flex items-center gap-1 rounded-xl border border-[#DCE5F5] bg-[#F4F7FF] px-2.5 py-2 text-[11px] font-semibold text-[#0052FF]"
                title="Return to Website"
              >
                <HiGlobeAlt className="text-sm" />
                <span className="sm:hidden">Website</span>
                <span className="hidden sm:inline">Return to Website</span>
              </Link>
              {student ? (
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-2.5 py-2 text-[11px] font-bold text-red-600 cursor-pointer"
                  title="Logout"
                >
                  <HiArrowRightOnRectangle className="text-sm" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              ) : (
                <Link
                  to="/internship-portal"
                  className="rounded-xl bg-[#0A1B4D] px-3 py-2 text-[11px] font-bold text-white"
                >
                  Login
                </Link>
              )}
            </div>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer ${
                    active
                      ? "bg-[#0052FF] text-white"
                      : "bg-[#F4F7FF] text-[#334155]"
                  }`}
                >
                  <Icon className="text-sm" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Workspace Content */}
        <div className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8 space-y-6">
          {justApplied && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800 flex items-center gap-2.5">
              <HiCheckCircle className="text-xl shrink-0 text-emerald-600" />
              <span>
                Application submitted successfully! Your details are saved below — we will review and email your Offer Letter within 24–48 hours.
              </span>
            </div>
          )}

          {/* Multiple Applications Switcher */}
          {applications.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#64748B] mr-1">
                Applications:
              </span>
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

          {/* ===== TAB: OVERVIEW ===== */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Executive Welcome Banner */}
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
                      <span>2026 Remote Internship Cohort</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk']">
                      Welcome back, {data.name}!
                    </h1>
                    <p className="text-sm text-white/85">
                      {data.role} • {data.duration} • 100% Remote (Unpaid)
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/12 border border-white/20 px-4 py-2.5 text-left sm:text-right shrink-0">
                    <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-white/75">
                      {data.offerId ? "Offer Ref ID" : "Status"}
                    </div>
                    <div className="text-sm font-mono font-bold text-[#FDE68A]">
                      {data.offerId || "Under Review"}
                    </div>
                  </div>
                </div>

                {/* 5-Step Progress Strip */}
                <div className="mt-7 grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {steps.map((s, idx) => (
                    <div
                      key={s.label}
                      className={`rounded-xl px-3 py-2.5 text-[11px] font-semibold flex items-center gap-2 ${
                        s.done
                          ? "bg-white text-[#0A1B4D]"
                          : "bg-white/10 text-white/75 border border-white/15"
                      }`}
                    >
                      <HiCheckCircle
                        className={`text-base shrink-0 ${
                          s.done ? "text-emerald-600" : "text-white/40"
                        }`}
                      />
                      <span className="truncate">
                        {idx + 1}. {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {[
                  {
                    label: "Application",
                    val: "Submitted",
                    done: true,
                    sub: new Date(data.submittedAt).toLocaleDateString("en-IN"),
                    tab: "application" as DashboardTab,
                  },
                  {
                    label: "Offer Letter",
                    val: offerReady ? "Ready" : "Pending",
                    done: offerReady,
                    sub: data.offerId || "Under review",
                    tab: "offer" as DashboardTab,
                  },
                  {
                    label: "Project Task",
                    val: projectSubmitted
                      ? "Submitted"
                      : projectAssigned
                      ? "Assigned"
                      : "Pending",
                    done: projectAssigned,
                    sub: data.project?.deadline
                      ? `Due ${new Date(data.project.deadline).toLocaleDateString("en-IN")}`
                      : "Awaiting mentor",
                    tab: "project" as DashboardTab,
                  },
                  {
                    label: "Certificate",
                    val: certReady ? "Unlocked" : "Locked",
                    done: certReady,
                    sub: data.certificate?.certId || "After project",
                    tab: "certificate" as DashboardTab,
                  },
                ].map((kpi) => (
                  <button
                    key={kpi.label}
                    onClick={() => setActiveTab(kpi.tab)}
                    className={`text-left rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${
                      kpi.done
                        ? "border-emerald-200 bg-emerald-50/70"
                        : "border-[#DCE5F5] bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.1em] text-[#64748B]">
                      <span>{kpi.label}</span>
                      {kpi.done ? (
                        <HiCheckCircle className="text-base text-emerald-600" />
                      ) : (
                        <HiClock className="text-sm text-[#94A3B8]" />
                      )}
                    </div>
                    <div
                      className={`mt-1.5 text-lg font-bold font-['Space_Grotesk'] ${
                        kpi.done ? "text-emerald-700" : "text-[#0A0F1F]"
                      }`}
                    >
                      {kpi.val}
                    </div>
                    <div className="mt-0.5 text-[10.5px] font-mono text-[#64748B] truncate">
                      {kpi.sub}
                    </div>
                  </button>
                ))}
              </div>

              {/* Quick Actions Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => (offerReady ? setDocModal("offer") : setActiveTab("offer"))}
                  className="text-left rounded-2xl border border-[#DCE5F5] bg-white p-5 hover:border-[#0052FF] transition cursor-pointer space-y-2"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#0052FF]">
                    <HiDocumentCheck className="text-xl" />
                  </span>
                  <div className="text-sm font-bold text-[#0A0F1F]">Offer Letter PDF</div>
                  <div className="text-xs text-[#64748B] inline-flex items-center gap-1">
                    {offerReady ? "Download signed copy" : "Check status"} <HiArrowRight />
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab("project")}
                  className="text-left rounded-2xl border border-[#DCE5F5] bg-white p-5 hover:border-[#0052FF] transition cursor-pointer space-y-2"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                    <HiClipboardDocumentList className="text-xl" />
                  </span>
                  <div className="text-sm font-bold text-[#0A0F1F]">Project Workspace</div>
                  <div className="text-xs text-[#64748B] inline-flex items-center gap-1">
                    {projectAssigned ? "View brief & submit" : "Awaiting assignment"} <HiArrowRight />
                  </div>
                </button>

                <button
                  onClick={() => (certReady ? setDocModal("certificate") : setActiveTab("certificate"))}
                  className="text-left rounded-2xl border border-[#DCE5F5] bg-white p-5 hover:border-[#5B2EFF] transition cursor-pointer space-y-2"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#5B2EFF]">
                    <HiCheckBadge className="text-xl" />
                  </span>
                  <div className="text-sm font-bold text-[#0A0F1F]">Certificate PDF</div>
                  <div className="text-xs text-[#64748B] inline-flex items-center gap-1">
                    {certReady ? "Download verified cert" : "Unlocks after review"} <HiArrowRight />
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* ===== TAB: MY DETAILS ===== */}
          {activeTab === "application" && (
            <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF2F6] pb-4">
                <div>
                  <h2 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                    My Submitted Application Details
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Submitted on{" "}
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
                <div className="space-y-3 pt-1">
                  <div className="flex flex-wrap gap-2.5 text-xs">
                    {data.portfolioUrl && (
                      <a
                        href={data.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5F5] bg-[#EEF4FF] px-3.5 py-2 font-semibold text-[#0052FF]"
                      >
                        <HiLink /> GitHub / Portfolio
                      </a>
                    )}
                    {data.linkedinUrl && (
                      <a
                        href={data.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5F5] bg-[#F8FAFC] px-3.5 py-2 font-semibold text-[#0A1B4D]"
                      >
                        <HiArrowTopRightOnSquare /> LinkedIn
                      </a>
                    )}
                    {data.resumeUrl && data.resumeUrl.startsWith("http") && (
                      <a
                        href={data.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 font-semibold text-[#5B2EFF]"
                      >
                        <HiDocumentText /> View Resume
                      </a>
                    )}
                  </div>
                  {data.motivation && (
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs text-[#334155]">
                      <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#64748B] mb-1">
                        Statement / Note
                      </div>
                      <p className="leading-relaxed">{data.motivation}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ===== TAB: OFFER LETTER ===== */}
          {activeTab === "offer" && (
            <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#0052FF]">
                    <HiDocumentCheck className="text-2xl" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      Official Internship Offer Letter
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      {offerReady
                        ? `Ref ID: ${data.offerId} • Signed with official seal & signature`
                        : "Pending selection review (typically within 24–48 hours)"}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                    offerReady
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-amber-50 text-amber-700 border-amber-200"
                  }`}
                >
                  {offerReady ? "✓ Issued & Ready" : "Under Review"}
                </span>
              </div>

              {offerReady ? (
                <div className="rounded-2xl border border-[#DCE5F5] bg-[#F4F7FF] p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <div className="text-[10px] font-mono uppercase text-[#64748B]">Role</div>
                      <div className="font-bold text-[#0A1B4D]">{data.role}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase text-[#64748B]">Duration</div>
                      <div className="font-bold text-[#0A1B4D]">{data.duration}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase text-[#64748B]">Mode</div>
                      <div className="font-bold text-[#0A1B4D]">100% Remote (Unpaid)</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setDocModal("offer")}
                    className="nx-btn-primary px-6 py-3.5 text-sm"
                  >
                    <HiPrinter /> View &amp; Download Offer Letter (PDF)
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center space-y-2">
                  <HiClock className="mx-auto text-3xl text-amber-500" />
                  <div className="text-sm font-bold text-[#0A0F1F]">
                    Your application is being reviewed
                  </div>
                  <p className="text-xs text-[#64748B] max-w-md mx-auto">
                    As soon as our team approves your profile, you&apos;ll receive a Congratulations email and your signed Offer Letter will unlock right here.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ===== TAB: PROJECT ===== */}
          {activeTab === "project" && (
            <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF2F6] pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFDF5] border border-[#FDE68A] text-[#B45309]">
                    <HiClipboardDocumentList className="text-xl" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      Assigned Project &amp; Submission
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Download the brief PDF, complete your task, and submit your links here.
                    </p>
                  </div>
                </div>
                {data.project?.deadline && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
                    <HiClock /> Due:{" "}
                    {new Date(data.project.deadline).toLocaleDateString("en-IN")}
                  </span>
                )}
              </div>

              {!data.project ? (
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center space-y-2">
                  <HiClipboardDocumentList className="mx-auto text-3xl text-[#94A3B8]" />
                  <div className="text-sm font-bold text-[#0A0F1F]">
                    No project assigned yet
                  </div>
                  <p className="text-xs text-[#64748B] max-w-md mx-auto">
                    You will get an email notification as soon as our mentor assigns your project task and brief PDF.
                  </p>
                </div>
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
                          Expected Deliverables
                        </div>
                        <p className="text-xs text-[#334155] whitespace-pre-line">
                          {data.project.deliverables}
                        </p>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {data.project.pdfUrl && (
                        <a
                          href={data.project.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0052FF] px-4 py-2 text-xs font-bold text-white hover:bg-[#003FD1] transition"
                        >
                          <HiDocumentText className="text-sm" />
                          <span>Download Project Brief ({data.project.pdfName || "PDF"})</span>
                        </a>
                      )}
                      {data.project.refUrl && (
                        <a
                          href={data.project.refUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0052FF] hover:border-[#0052FF] transition"
                        >
                          <HiArrowTopRightOnSquare /> Open Reference / Assets
                        </a>
                      )}
                    </div>
                  </div>

                  <form onSubmit={handleProjectSubmit} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#0A0F1F]">
                        {projectSubmitted
                          ? "Update Your Submission"
                          : "Submit Your Completed Project"}
                      </h4>
                      {projectSubmitted && (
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
                        Notes / Summary of Work
                      </label>
                      <textarea
                        rows={3}
                        value={submissionNotes}
                        onChange={(e) => setSubmissionNotes(e.target.value)}
                        placeholder="Describe what you built, tools used, or screenshots link..."
                        className="w-full rounded-xl border border-[#CBD5E1] px-4 py-2.5 text-sm outline-none focus:border-[#0052FF]"
                      />
                    </div>

                    {submitErr && (
                      <p className="text-xs font-semibold text-red-600">{submitErr}</p>
                    )}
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
                        : projectSubmitted
                        ? "Resubmit Project"
                        : "Submit Completed Project"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* ===== TAB: CERTIFICATE ===== */}
          {activeTab === "certificate" && (
            <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#5B2EFF]">
                    <HiCheckBadge className="text-2xl" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                      Verified Completion Certificate
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      {certReady
                        ? `Credential ID: ${data.certificate?.certId}`
                        : "Unlocks once your submitted project is approved"}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                    certReady
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-slate-100 text-slate-600 border-slate-200"
                  }`}
                >
                  {certReady ? "✓ Unlocked" : "Locked"}
                </span>
              </div>

              {certReady ? (
                <div className="rounded-2xl border border-[#D4AF37]/60 bg-[#FFFDF5] p-6 space-y-4">
                  <p className="text-sm text-[#1E293B]">
                    Congratulations, <strong>{data.name}</strong>! Your verified{" "}
                    <strong>Certificate of Internship Completion</strong> with official seal, gold laurel wreath, and signature is ready to download.
                  </p>
                  <button
                    onClick={() => setDocModal("certificate")}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0A1B4D] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#5B2EFF] transition cursor-pointer"
                  >
                    <HiCheckBadge /> View &amp; Download Certificate (PDF)
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center space-y-2">
                  <HiLockClosed className="mx-auto text-3xl text-[#94A3B8]" />
                  <div className="text-sm font-bold text-[#0A0F1F]">
                    Certificate is locked for now
                  </div>
                  <p className="text-xs text-[#64748B] max-w-md mx-auto">
                    Complete and submit your assigned internship project in the{" "}
                    <button
                      onClick={() => setActiveTab("project")}
                      className="font-bold text-[#0052FF] hover:underline cursor-pointer"
                    >
                      Project Task
                    </button>{" "}
                    tab. After mentor review, your verified PDF certificate will unlock here and be emailed to you.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ===== TAB: HELP & SUPPORT ===== */}
          {activeTab === "support" && (
            <div className="rounded-3xl border border-[#DCE5F5] bg-white p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                Help &amp; Mentor Support
              </h2>
              <p className="text-sm text-[#475569]">
                Questions about your Offer Letter, project brief, deadlines, or Certificate? Reach our team directly.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="mailto:nexoralabtechnologies@gmail.com"
                  className="rounded-2xl border border-[#DCE5F5] bg-[#F4F7FF] p-5 hover:border-[#0052FF] transition space-y-1.5"
                >
                  <HiEnvelope className="text-2xl text-[#0052FF]" />
                  <div className="text-sm font-bold text-[#0A0F1F]">Email Support</div>
                  <div className="text-xs text-[#0052FF] break-all">
                    nexoralabtechnologies@gmail.com
                  </div>
                </a>
                <a
                  href="https://wa.me/916361702571"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 hover:border-emerald-500 transition space-y-1.5"
                >
                  <FaWhatsapp className="text-2xl text-emerald-600" />
                  <div className="text-sm font-bold text-[#0A0F1F]">WhatsApp Helpdesk</div>
                  <div className="text-xs font-semibold text-emerald-700">+91 63617 02571</div>
                </a>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Document Viewer / PDF Export Modal */}
      {docModal && docData && (
        <div className="fixed inset-0 z-[10060] flex flex-col bg-[#0F172A]/90 backdrop-blur-sm">
          <div className="nx-no-print flex flex-wrap items-center justify-between gap-3 bg-[#0A0F1F] px-5 py-3 text-white border-b border-white/10">
            <div className="text-sm font-bold font-['Space_Grotesk']">
              {docModal === "offer"
                ? "Official Offer Letter"
                : "Verified Completion Certificate"}{" "}
              — <span className="font-mono text-xs text-[#FDE68A]">{docData.docId}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-xl border border-white/15 bg-white/10 p-0.5">
                <button
                  onClick={zoomOut}
                  disabled={previewScale <= 0.3}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-white hover:bg-white/15 disabled:opacity-35 cursor-pointer"
                  title="Zoom Out"
                  aria-label="Zoom Out"
                >
                  <HiMagnifyingGlassMinus className="text-sm" />
                </button>
                <button
                  onClick={zoomFit}
                  className="px-2 py-1 text-[11px] font-mono font-bold text-[#FDE68A] hover:bg-white/10 rounded-lg cursor-pointer min-w-[46px] text-center"
                  title="Click to reset to Fit"
                >
                  {Math.round(previewScale * 100)}%
                </button>
                <button
                  onClick={zoomIn}
                  disabled={previewScale >= 1.6}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-white hover:bg-white/15 disabled:opacity-35 cursor-pointer"
                  title="Zoom In"
                  aria-label="Zoom In"
                >
                  <HiMagnifyingGlassPlus className="text-sm" />
                </button>
                {customZoom !== null && (
                  <button
                    onClick={zoomFit}
                    className="px-2 py-1 text-[10.5px] font-semibold text-slate-200 hover:bg-white/15 rounded-lg cursor-pointer"
                    title="Auto Fit Page"
                  >
                    Fit
                  </button>
                )}
              </div>
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0052FF] px-4 py-2 text-xs font-bold text-white hover:bg-[#00B8FF] transition cursor-pointer"
              >
                <HiPrinter /> Download / Print PDF
              </button>
              <button
                onClick={() => {
                  setDocModal(null);
                  setCustomZoom(null);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-red-500/80 cursor-pointer"
                aria-label="Close"
              >
                <HiXMark className="text-lg" />
              </button>
            </div>
          </div>

          <div className="nx-print-stage flex-1 overflow-auto p-4 sm:p-6 flex">
            <div
              className="relative shrink-0 m-auto"
              style={{
                width: Math.round(docDims.w * previewScale),
                height: Math.round(docDims.h * previewScale),
              }}
            >
              <div
                className="origin-top-left"
                style={{
                  width: docDims.w,
                  height: docDims.h,
                  transform: `scale(${previewScale})`,
                }}
              >
                {docModal === "offer" ? (
                  <OfferLetterDocument data={docData} />
                ) : (
                  <CertificateDocument data={docData} />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InternshipPortalPage;
