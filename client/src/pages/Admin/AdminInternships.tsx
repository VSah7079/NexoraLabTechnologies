import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  HiAcademicCap,
  HiMagnifyingGlass,
  HiDocumentCheck,
  HiCheckBadge,
  HiArrowDownTray,
  HiArrowPath,
  HiTrash,
  HiXMark,
  HiPrinter,
  HiPlus,
  HiCog6Tooth,
  HiCheckCircle,
  HiDocumentText,
  HiLink,
  HiSparkles,
  HiArrowUpTray,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import AdminLayout from "./AdminLayout";
import { adminService } from "@/services/admin.service";
import { INTERNSHIP_ROLES, INTERNSHIP_DURATIONS } from "@/data/internships";
import {
  OfferLetterDocument,
  CertificateDocument,
  type InternshipDocData,
} from "./InternshipDocumentTemplates";

interface SubmissionItem {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  phone?: string;
  countryCode?: string;
  roleApplied?: string;
  experience?: string;
  portfolioUrl?: string;
  resumeUrl?: string;
  message?: string;
  status?: string;
  notes?: { text: string; createdAt?: string }[];
  createdAt: string;
}

const STATUS_META: Record<string, { label: string; cls: string }> = {
  new: { label: "New Applicant", cls: "bg-[#EEF4FF] border-[#D8E4FA] text-[#0052FF]" },
  in_review: { label: "Shortlisted", cls: "bg-indigo-50 border-indigo-200 text-indigo-700" },
  contacted: { label: "Offer Sent", cls: "bg-amber-50 border-amber-200 text-amber-700" },
  converted: { label: "Certified", cls: "bg-emerald-50 border-emerald-200 text-emerald-700" },
  archived: { label: "Archived", cls: "bg-[#F1F5F9] border-[#E2E8F0] text-[#475569]" },
};

const STORAGE_SEAL_KEY = "nx_admin_custom_seal";
const STORAGE_SIGN_KEY = "nx_admin_custom_signature";
const STORAGE_SIGNATORY_KEY = "nx_admin_signatory_meta";

const parseField = (message = "", key: string): string => {
  const regex = new RegExp(`${key}:\\s*([^|]+)`, "i");
  const m = message.match(regex);
  return m ? m[1].trim() : "";
};

const addMonthsIso = (startIso: string, duration: string): string => {
  const d = startIso ? new Date(startIso) : new Date();
  if (Number.isNaN(d.getTime())) return new Date().toISOString().split("T")[0];
  let months = 2;
  if (/1\s*month/i.test(duration)) months = 1;
  else if (/3\s*month/i.test(duration)) months = 3;
  else if (/6\s*month/i.test(duration)) months = 6;
  d.setMonth(d.getMonth() + months);
  return d.toISOString().split("T")[0];
};

const makeDocId = (type: "offer" | "certificate") => {
  const year = new Date().getFullYear();
  const prefix = type === "offer" ? "OFF" : "CERT";
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `NXL/${prefix}/${year}/${rand}`;
};

const todayIso = () => new Date().toISOString().split("T")[0];

const AdminInternships: React.FC = () => {
  const [items, setItems] = useState<SubmissionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [offlineWarning, setOfflineWarning] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");

  // Brand assets (Seal + Signature persisted in localStorage)
  const [customSealUrl, setCustomSealUrl] = useState<string>(() => localStorage.getItem(STORAGE_SEAL_KEY) || "");
  const [customSignatureUrl, setCustomSignatureUrl] = useState<string>(() => localStorage.getItem(STORAGE_SIGN_KEY) || "");
  const [defaultSignatory, setDefaultSignatory] = useState<{ name: string; title: string }>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_SIGNATORY_KEY) || "{}");
      return {
        name: saved.name || "Vikram Sah",
        title: saved.title || "Founder & Director",
      };
    } catch {
      return { name: "Vikram Sah", title: "Founder & Director" };
    }
  });
  const [assetsModalOpen, setAssetsModalOpen] = useState(false);

  // Document Studio Modal
  const [activeDoc, setActiveDoc] = useState<InternshipDocData | null>(null);
  const [activeApplicantId, setActiveApplicantId] = useState<string | null>(null);
  const [savingDoc, setSavingDoc] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const fetchInternships = useCallback(async () => {
    setLoading(true);
    setOfflineWarning(false);
    try {
      const res = await adminService.getSubmissions({ type: "career", limit: 200 });
      if (res?.success) {
        setItems(res.data || res.submissions || []);
      } else {
        setItems([]);
      }
    } catch {
      setOfflineWarning(true);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInternships();
  }, [fetchInternships]);

  const parsedItems = useMemo(() => {
    return items.map((item) => ({
      ...item,
      idKey: item._id || item.id || `${item.email}_${item.createdAt}`,
      college: parseField(item.message, "College/Institute"),
      degree: parseField(item.message, "Degree & Year"),
      cityState: parseField(item.message, "City/State"),
      duration: parseField(item.message, "Duration") || INTERNSHIP_DURATIONS[1],
      availability: parseField(item.message, "Availability"),
      unpaidAck: /YES/i.test(parseField(item.message, "Unpaid Policy Acknowledged")),
    }));
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return parsedItems.filter((it) => {
      if (statusFilter !== "all" && (it.status || "new") !== statusFilter) return false;
      if (roleFilter !== "all" && it.roleApplied !== roleFilter) return false;
      if (!q) return true;
      return (
        (it.name || "").toLowerCase().includes(q) ||
        (it.email || "").toLowerCase().includes(q) ||
        (it.roleApplied || "").toLowerCase().includes(q) ||
        (it.college || "").toLowerCase().includes(q) ||
        (it.cityState || "").toLowerCase().includes(q)
      );
    });
  }, [parsedItems, search, statusFilter, roleFilter]);

  const stats = useMemo(() => {
    const total = parsedItems.length;
    const newCount = parsedItems.filter((i) => (i.status || "new") === "new").length;
    const shortlisted = parsedItems.filter((i) => i.status === "in_review").length;
    const offerSent = parsedItems.filter((i) => i.status === "contacted").length;
    const certified = parsedItems.filter((i) => i.status === "converted").length;
    return { total, newCount, shortlisted, offerSent, certified };
  }, [parsedItems]);

  const openDocument = (
    docType: "offer" | "certificate",
    applicant?: (typeof parsedItems)[number]
  ) => {
    const start = todayIso();
    const duration = applicant?.duration || INTERNSHIP_DURATIONS[1];
    setActiveApplicantId(applicant ? (applicant._id || applicant.id || null) : null);
    setActiveDoc({
      docType,
      docId: makeDocId(docType),
      internName: applicant?.name || "",
      email: applicant?.email || "",
      phone: applicant?.phone ? `${applicant.countryCode || "+91"} ${applicant.phone}` : "",
      cityState: applicant?.cityState || "",
      college: applicant?.college || "",
      degree: applicant?.degree || "",
      role: applicant?.roleApplied || INTERNSHIP_ROLES[0].title,
      duration,
      startDate: start,
      endDate: addMonthsIso(start, duration),
      issueDate: todayIso(),
      signatoryName: defaultSignatory.name,
      signatoryTitle: defaultSignatory.title,
      customNote: "",
      showSeal: true,
      showSignature: true,
      customSealUrl: customSealUrl || undefined,
      customSignatureUrl: customSignatureUrl || undefined,
    });
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await adminService.updateSubmissionStatus(id, status);
      setItems((prev) =>
        prev.map((it) => ((it._id || it.id) === id ? { ...it, status } : it))
      );
      showToast(`Status updated to ${STATUS_META[status]?.label || status}`);
    } catch {
      showToast("Could not update status (backend offline?)");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this internship application permanently?")) return;
    try {
      await adminService.deleteSubmission(id);
      setItems((prev) => prev.filter((it) => (it._id || it.id) !== id));
      showToast("Application deleted.");
    } catch {
      showToast("Could not delete application.");
    }
  };

  const handleAssetUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    kind: "seal" | "signature"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("Please upload PNG/JPG under 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (kind === "seal") {
        setCustomSealUrl(dataUrl);
        localStorage.setItem(STORAGE_SEAL_KEY, dataUrl);
        setActiveDoc((d) => (d ? { ...d, customSealUrl: dataUrl } : d));
        showToast("Custom Company Seal saved!");
      } else {
        setCustomSignatureUrl(dataUrl);
        localStorage.setItem(STORAGE_SIGN_KEY, dataUrl);
        setActiveDoc((d) => (d ? { ...d, customSignatureUrl: dataUrl } : d));
        showToast("Custom Signature saved!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearAsset = (kind: "seal" | "signature") => {
    if (kind === "seal") {
      setCustomSealUrl("");
      localStorage.removeItem(STORAGE_SEAL_KEY);
      setActiveDoc((d) => (d ? { ...d, customSealUrl: undefined } : d));
      showToast("Reverted to built-in Official Seal.");
    } else {
      setCustomSignatureUrl("");
      localStorage.removeItem(STORAGE_SIGN_KEY);
      setActiveDoc((d) => (d ? { ...d, customSignatureUrl: undefined } : d));
      showToast("Reverted to built-in Signature.");
    }
  };

  const handleSaveSignatory = () => {
    localStorage.setItem(STORAGE_SIGNATORY_KEY, JSON.stringify(defaultSignatory));
    setActiveDoc((d) =>
      d ? { ...d, signatoryName: defaultSignatory.name, signatoryTitle: defaultSignatory.title } : d
    );
    showToast("Signatory details saved!");
  };

  const handlePrint = () => {
    if (!activeDoc) return;
    const isLandscape = activeDoc.docType === "certificate";
    const styleId = "nx-dynamic-print-page";
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@page { size: A4 ${isLandscape ? "landscape" : "portrait"}; margin: 0; }`;
    document.title = `${
      activeDoc.docType === "offer" ? "Offer_Letter" : "Certificate"
    }_${(activeDoc.internName || "Intern").replace(/\s+/g, "_")}_${activeDoc.docId.replace(/\//g, "-")}`;
    window.print();
  };

  const handleMarkIssued = async () => {
    if (!activeDoc || !activeApplicantId) {
      showToast("Open from an applicant row to save status.");
      return;
    }
    setSavingDoc(true);
    try {
      const nextStatus = activeDoc.docType === "offer" ? "contacted" : "converted";
      const label = activeDoc.docType === "offer" ? "Offer Letter" : "Completion Certificate";
      await adminService.updateSubmissionStatus(activeApplicantId, nextStatus);
      await adminService.addSubmissionNote(
        activeApplicantId,
        `${label} generated (Ref: ${activeDoc.docId}, Role: ${activeDoc.role}, ${activeDoc.startDate} to ${activeDoc.endDate})`
      );
      setItems((prev) =>
        prev.map((it) =>
          (it._id || it.id) === activeApplicantId ? { ...it, status: nextStatus } : it
        )
      );
      showToast(`${label} logged & status updated!`);
    } catch {
      showToast("Could not update applicant record (backend offline?)");
    } finally {
      setSavingDoc(false);
    }
  };

  const handleCopyWhatsApp = async () => {
    if (!activeDoc) return;
    const msg =
      activeDoc.docType === "offer"
        ? `Hi ${activeDoc.internName}, Congratulations! You have been selected for the Unpaid Remote Internship at NexoraLab Technologies as ${activeDoc.role} (${activeDoc.duration}, ${activeDoc.startDate} to ${activeDoc.endDate}). Your Offer Letter Ref ID is ${activeDoc.docId}. Please share your acknowledgement.`
        : `Hi ${activeDoc.internName}, Congratulations on completing your Remote Internship as ${activeDoc.role} at NexoraLab Technologies! Your verified Certificate of Completion ID is ${activeDoc.docId}. Wishing you great success ahead!`;
    try {
      await navigator.clipboard.writeText(msg);
      showToast("WhatsApp message copied!");
    } catch {
      showToast("Copy failed — select text manually.");
    }
  };

  const uniqueRoles = useMemo(() => {
    const set = new Set<string>();
    parsedItems.forEach((i) => i.roleApplied && set.add(i.roleApplied));
    INTERNSHIP_ROLES.forEach((r) => set.add(r.title));
    return [...set];
  }, [parsedItems]);

  return (
    <AdminLayout
      title="Internships & Documents"
      subtitle="Collect all unpaid remote internship applications and generate official Offer Letters & Completion Certificates with Seal & Signature."
      badge="Docs"
      nativeLight
      actionButton={
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setAssetsModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0A0F1F] hover:border-[#0052FF] hover:text-[#0052FF] transition cursor-pointer"
          >
            <HiCog6Tooth className="text-sm" />
            <span>Seal &amp; Signature</span>
          </button>
          <button
            onClick={() => openDocument("offer")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#0052FF]/30 bg-[#EEF4FF] px-3.5 py-2 text-xs font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition cursor-pointer"
          >
            <HiPlus className="text-sm" />
            <span>New Offer Letter</span>
          </button>
          <button
            onClick={() => openDocument("certificate")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0052FF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#003FD1] transition cursor-pointer"
          >
            <HiCheckBadge className="text-sm" />
            <span>New Certificate</span>
          </button>
        </div>
      }
    >
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[11000] flex items-center gap-2 rounded-xl bg-[#0A0F1F] px-4 py-3 text-xs font-semibold text-white shadow-xl">
          <HiCheckCircle className="text-emerald-400 text-base" />
          <span>{toast}</span>
        </div>
      )}

      {offlineWarning && (
        <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Backend API unreachable right now. You can still generate &amp; download Offer Letters
          and Certificates using the <strong>New Offer Letter</strong> /{" "}
          <strong>New Certificate</strong> buttons above.
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[
          { label: "Total Applicants", value: stats.total, color: "text-[#0A0F1F]", bg: "bg-white" },
          { label: "New", value: stats.newCount, color: "text-[#0052FF]", bg: "bg-[#EEF4FF]" },
          { label: "Shortlisted", value: stats.shortlisted, color: "text-indigo-700", bg: "bg-indigo-50" },
          { label: "Offer Sent", value: stats.offerSent, color: "text-amber-700", bg: "bg-amber-50" },
          { label: "Certified", value: stats.certified, color: "text-emerald-700", bg: "bg-emerald-50" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-2xl border border-[#E2E8F0] p-4 ${kpi.bg}`}
          >
            <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#64748B]">
              {kpi.label}
            </div>
            <div className={`mt-1 text-2xl font-bold font-['Space_Grotesk'] ${kpi.color}`}>
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      {/* Filters & Toolbar */}
      <div className="mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <HiMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, college, role..."
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] pl-9 pr-3 py-2 text-xs text-[#0A0F1F] outline-none focus:border-[#0052FF] focus:bg-white"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0A0F1F] outline-none focus:border-[#0052FF]"
          >
            <option value="all">All Statuses</option>
            {Object.entries(STATUS_META).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="max-w-[220px] rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0A0F1F] outline-none focus:border-[#0052FF]"
          >
            <option value="all">All Roles</option>
            {uniqueRoles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchInternships}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#334155] hover:border-[#0052FF] hover:text-[#0052FF] cursor-pointer"
          >
            <HiArrowPath className={loading ? "animate-spin" : ""} />
            <span>Refresh</span>
          </button>
          <a
            href={adminService.getExportUrl("career")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#334155] hover:border-[#0052FF] hover:text-[#0052FF]"
          >
            <HiArrowDownTray />
            <span>Export CSV</span>
          </a>
        </div>
      </div>

      {/* Applicants Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
        {loading ? (
          <div className="p-12 text-center text-sm text-[#64748B]">Loading applications...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#0052FF]">
              <HiAcademicCap className="text-2xl" />
            </div>
            <div className="text-sm font-bold text-[#0A0F1F]">No internship applications yet</div>
            <p className="text-xs text-[#64748B] max-w-md mx-auto">
              Applications submitted from <strong>/internships/apply</strong> appear here
              automatically. You can also generate an Offer Letter or Certificate manually anytime.
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <button
                onClick={() => openDocument("offer")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF4FF] px-4 py-2 text-xs font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition cursor-pointer"
              >
                <HiDocumentCheck />
                <span>Generate Offer Letter</span>
              </button>
              <button
                onClick={() => openDocument("certificate")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0052FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#003FD1] transition cursor-pointer"
              >
                <HiCheckBadge />
                <span>Generate Certificate</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                <tr>
                  <th className="px-4 py-3">Intern</th>
                  <th className="px-4 py-3">Role &amp; Duration</th>
                  <th className="px-4 py-3">College / City</th>
                  <th className="px-4 py-3">Links</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Generate Docs &amp; Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filtered.map((item) => {
                  const id = item._id || item.id || "";
                  const st = item.status || "new";
                  const meta = STATUS_META[st] || STATUS_META.new;
                  const cleanPhone = (item.phone || "").replace(/\D/g, "");
                  return (
                    <tr key={item.idKey} className="hover:bg-[#F8FAFC]/80 transition-colors">
                      <td className="px-4 py-3.5 align-top">
                        <div className="font-bold text-[#0A0F1F]">{item.name}</div>
                        <div className="text-[11px] text-[#64748B]">{item.email}</div>
                        {item.phone && (
                          <div className="text-[11px] font-mono text-[#475569]">
                            {item.countryCode || "+91"} {item.phone}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <div className="font-semibold text-[#0052FF] max-w-[200px]">
                          {item.roleApplied || "Intern"}
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-0.5">
                          {item.duration} • Remote • Unpaid
                        </div>
                        {item.unpaidAck && (
                          <span className="mt-1 inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                            <HiCheckCircle className="text-[11px]" /> Policy Accepted
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <div className="text-[#0A0F1F] font-medium max-w-[180px] truncate">
                          {item.college || "—"}
                        </div>
                        <div className="text-[11px] text-[#64748B]">
                          {[item.degree, item.cityState].filter(Boolean).join(" • ") || "—"}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <div className="flex flex-col gap-1">
                          {item.portfolioUrl && (
                            <a
                              href={item.portfolioUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0052FF] hover:underline"
                            >
                              <HiLink /> Portfolio
                            </a>
                          )}
                          {item.resumeUrl && item.resumeUrl.startsWith("http") && (
                            <a
                              href={item.resumeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B2EFF] hover:underline"
                            >
                              <HiDocumentText /> Resume
                            </a>
                          )}
                          {!item.portfolioUrl && !(item.resumeUrl && item.resumeUrl.startsWith("http")) && (
                            <span className="text-[11px] text-[#94A3B8]">—</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <select
                          value={st}
                          onChange={(e) => id && handleStatusChange(id, e.target.value)}
                          className={`rounded-full border px-2.5 py-1 text-[10.5px] font-semibold outline-none cursor-pointer ${meta.cls}`}
                        >
                          {Object.entries(STATUS_META).map(([k, v]) => (
                            <option key={k} value={k}>
                              {v.label}
                            </option>
                          ))}
                        </select>
                        <div className="mt-1 text-[10px] text-[#94A3B8]">
                          {new Date(item.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top text-right">
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          <button
                            onClick={() => openDocument("offer", item)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#EEF4FF] border border-[#D8E4FA] px-2.5 py-1.5 text-[11px] font-semibold text-[#0052FF] hover:bg-[#0052FF] hover:text-white transition cursor-pointer"
                            title="Generate Offer Letter"
                          >
                            <HiDocumentCheck /> Offer
                          </button>
                          <button
                            onClick={() => openDocument("certificate", item)}
                            className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-200 px-2.5 py-1.5 text-[11px] font-semibold text-[#5B2EFF] hover:bg-[#5B2EFF] hover:text-white transition cursor-pointer"
                            title="Generate Certificate"
                          >
                            <HiCheckBadge /> Cert
                          </button>
                          {cleanPhone && (
                            <a
                              href={`https://wa.me/${cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 hover:bg-emerald-600 hover:text-white transition"
                              title="WhatsApp"
                            >
                              <FaWhatsapp />
                            </a>
                          )}
                          {id && (
                            <button
                              onClick={() => handleDelete(id)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-600 hover:text-white transition cursor-pointer"
                              title="Delete"
                            >
                              <HiTrash />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Seal & Signature Settings Modal */}
      {assetsModalOpen && (
        <div className="fixed inset-0 z-[10050] flex items-center justify-center bg-[#0A0F1F]/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-[#DCE5F5] bg-white p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                  Company Seal &amp; Signature Settings
                </h2>
                <p className="text-xs text-[#64748B]">
                  Built-in official vector seal &amp; signature are active by default. Upload your
                  own transparent PNG anytime.
                </p>
              </div>
              <button
                onClick={() => setAssetsModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <HiXMark />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                  Signatory Name
                </label>
                <input
                  value={defaultSignatory.name}
                  onChange={(e) =>
                    setDefaultSignatory((p) => ({ ...p, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#0052FF]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0A0F1F] mb-1">
                  Designation / Title
                </label>
                <input
                  value={defaultSignatory.title}
                  onChange={(e) =>
                    setDefaultSignatory((p) => ({ ...p, title: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs outline-none focus:border-[#0052FF]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2.5 text-center">
                <div className="text-[11px] font-bold text-[#0A0F1F]">Company Seal (PNG)</div>
                <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#94A3B8] bg-white px-3 py-2.5 text-[11px] font-semibold text-[#0052FF] hover:border-[#0052FF]">
                  <HiArrowUpTray /> Upload Seal
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleAssetUpload(e, "seal")}
                    className="hidden"
                  />
                </label>
                {customSealUrl ? (
                  <button
                    onClick={() => handleClearAsset("seal")}
                    className="text-[10.5px] font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    Use Default SVG Seal
                  </button>
                ) : (
                  <div className="text-[10px] text-[#64748B]">Using Built-in Official Seal</div>
                )}
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2.5 text-center">
                <div className="text-[11px] font-bold text-[#0A0F1F]">Signature (PNG)</div>
                <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#94A3B8] bg-white px-3 py-2.5 text-[11px] font-semibold text-[#0052FF] hover:border-[#0052FF]">
                  <HiArrowUpTray /> Upload Signature
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleAssetUpload(e, "signature")}
                    className="hidden"
                  />
                </label>
                {customSignatureUrl ? (
                  <button
                    onClick={() => handleClearAsset("signature")}
                    className="text-[10.5px] font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    Use Default SVG Signature
                  </button>
                ) : (
                  <div className="text-[10px] text-[#64748B]">Using Built-in Signature</div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  handleSaveSignatory();
                  setAssetsModalOpen(false);
                }}
                className="rounded-xl bg-[#0052FF] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#003FD1] cursor-pointer"
              >
                Save &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Document Generator Studio Modal */}
      {activeDoc && (
        <div className="fixed inset-0 z-[10060] flex flex-col bg-[#0F172A]/85 backdrop-blur-sm">
          {/* Top Bar (Hidden in Print) */}
          <div className="nx-no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0A0F1F] px-5 py-3 text-white">
            <div className="flex items-center gap-3">
              <div className="flex rounded-xl bg-white/10 p-1">
                <button
                  onClick={() =>
                    setActiveDoc((d) =>
                      d ? { ...d, docType: "offer", docId: makeDocId("offer") } : d
                    )
                  }
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeDoc.docType === "offer"
                      ? "bg-[#0052FF] text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Offer Letter (A4)
                </button>
                <button
                  onClick={() =>
                    setActiveDoc((d) =>
                      d ? { ...d, docType: "certificate", docId: makeDocId("certificate") } : d
                    )
                  }
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeDoc.docType === "certificate"
                      ? "bg-[#5B2EFF] text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Certificate (Landscape)
                </button>
              </div>
              <span className="hidden sm:inline text-xs font-mono text-slate-300">
                {activeDoc.docId}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleCopyWhatsApp}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600/90 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
              >
                <FaWhatsapp /> Copy Msg
              </button>
              {activeApplicantId && (
                <button
                  onClick={handleMarkIssued}
                  disabled={savingDoc}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/25 cursor-pointer disabled:opacity-60"
                >
                  <HiSparkles />
                  {savingDoc
                    ? "Saving..."
                    : activeDoc.docType === "offer"
                    ? "Mark Offer Sent"
                    : "Mark Certified"}
                </button>
              )}
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0052FF] px-4 py-2 text-xs font-bold text-white hover:bg-[#00B8FF] transition cursor-pointer"
              >
                <HiPrinter /> Print / Save PDF
              </button>
              <button
                onClick={() => setActiveDoc(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-red-500/80 cursor-pointer"
                aria-label="Close Generator"
              >
                <HiXMark className="text-lg" />
              </button>
            </div>
          </div>

          {/* Body: Left Editor + Right Live Preview */}
          <div className="flex flex-1 overflow-hidden">
            {/* Left Controls (Hidden in Print) */}
            <div className="nx-no-print w-full max-w-[340px] shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-5 space-y-4">
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#0052FF] font-mono">
                Edit Document Details
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-[#0A0F1F] mb-1">Document / Ref ID</label>
                  <div className="flex gap-1.5">
                    <input
                      value={activeDoc.docId}
                      onChange={(e) => setActiveDoc({ ...activeDoc, docId: e.target.value })}
                      className="flex-1 rounded-lg border border-[#CBD5E1] px-2.5 py-2 font-mono text-[11px] outline-none focus:border-[#0052FF]"
                    />
                    <button
                      onClick={() =>
                        setActiveDoc({ ...activeDoc, docId: makeDocId(activeDoc.docType) })
                      }
                      className="rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-[11px] font-semibold hover:border-[#0052FF] cursor-pointer"
                      title="Regenerate ID"
                    >
                      <HiArrowPath />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#0A0F1F] mb-1">Intern Full Name</label>
                  <input
                    value={activeDoc.internName}
                    onChange={(e) => setActiveDoc({ ...activeDoc, internName: e.target.value })}
                    placeholder="e.g. Rahul Kumar"
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 outline-none focus:border-[#0052FF]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#0A0F1F] mb-1">Internship Role</label>
                  <select
                    value={activeDoc.role}
                    onChange={(e) => setActiveDoc({ ...activeDoc, role: e.target.value })}
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 outline-none focus:border-[#0052FF]"
                  >
                    {INTERNSHIP_ROLES.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#0A0F1F] mb-1">College / Institute</label>
                  <input
                    value={activeDoc.college}
                    onChange={(e) => setActiveDoc({ ...activeDoc, college: e.target.value })}
                    placeholder="College name"
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 outline-none focus:border-[#0052FF]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#0A0F1F] mb-1">Degree / Branch</label>
                  <input
                    value={activeDoc.degree}
                    onChange={(e) => setActiveDoc({ ...activeDoc, degree: e.target.value })}
                    placeholder="e.g. B.Tech CSE (3rd Year)"
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 outline-none focus:border-[#0052FF]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-[#0A0F1F] mb-1">Duration</label>
                    <select
                      value={activeDoc.duration}
                      onChange={(e) => {
                        const dur = e.target.value;
                        setActiveDoc({
                          ...activeDoc,
                          duration: dur,
                          endDate: addMonthsIso(activeDoc.startDate, dur),
                        });
                      }}
                      className="w-full rounded-lg border border-[#CBD5E1] px-2 py-2 text-[11px] outline-none focus:border-[#0052FF]"
                    >
                      {INTERNSHIP_DURATIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A0F1F] mb-1">Issue Date</label>
                    <input
                      type="date"
                      value={activeDoc.issueDate}
                      onChange={(e) => setActiveDoc({ ...activeDoc, issueDate: e.target.value })}
                      className="w-full rounded-lg border border-[#CBD5E1] px-2 py-2 text-[11px] outline-none focus:border-[#0052FF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-[#0A0F1F] mb-1">Start Date</label>
                    <input
                      type="date"
                      value={activeDoc.startDate}
                      onChange={(e) => {
                        const s = e.target.value;
                        setActiveDoc({
                          ...activeDoc,
                          startDate: s,
                          endDate: addMonthsIso(s, activeDoc.duration),
                        });
                      }}
                      className="w-full rounded-lg border border-[#CBD5E1] px-2 py-2 text-[11px] outline-none focus:border-[#0052FF]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A0F1F] mb-1">End Date</label>
                    <input
                      type="date"
                      value={activeDoc.endDate}
                      onChange={(e) => setActiveDoc({ ...activeDoc, endDate: e.target.value })}
                      className="w-full rounded-lg border border-[#CBD5E1] px-2 py-2 text-[11px] outline-none focus:border-[#0052FF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-[#0A0F1F] mb-1">Signatory</label>
                    <input
                      value={activeDoc.signatoryName}
                      onChange={(e) =>
                        setActiveDoc({ ...activeDoc, signatoryName: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-[11px] outline-none focus:border-[#0052FF]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A0F1F] mb-1">Title</label>
                    <input
                      value={activeDoc.signatoryTitle}
                      onChange={(e) =>
                        setActiveDoc({ ...activeDoc, signatoryTitle: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-[11px] outline-none focus:border-[#0052FF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#0A0F1F] mb-1">
                    Custom Remark (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={activeDoc.customNote}
                    onChange={(e) => setActiveDoc({ ...activeDoc, customNote: e.target.value })}
                    placeholder="Add special appreciation or project name..."
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 outline-none focus:border-[#0052FF]"
                  />
                </div>

                {/* Seal & Signature Toggles */}
                <div className="flex flex-col gap-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                  <label className="flex items-center gap-2 cursor-pointer font-semibold text-[#0A0F1F]">
                    <input
                      type="checkbox"
                      checked={activeDoc.showSeal}
                      onChange={(e) => setActiveDoc({ ...activeDoc, showSeal: e.target.checked })}
                      className="accent-[#0052FF]"
                    />
                    <span>Show Official Company Seal</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer font-semibold text-[#0A0F1F]">
                    <input
                      type="checkbox"
                      checked={activeDoc.showSignature}
                      onChange={(e) =>
                        setActiveDoc({ ...activeDoc, showSignature: e.target.checked })
                      }
                      className="accent-[#0052FF]"
                    />
                    <span>Show Authorized Signature</span>
                  </label>
                  <button
                    onClick={() => setAssetsModalOpen(true)}
                    className="mt-1 text-left text-[11px] font-semibold text-[#0052FF] hover:underline cursor-pointer"
                  >
                    + Upload custom Seal / Signature PNG
                  </button>
                </div>
              </div>
            </div>

            {/* Right Live Preview Area */}
            <div className="nx-print-stage flex-1 overflow-auto bg-[#1E293B] p-6 sm:p-8 flex justify-center items-center">
              <div
                className="origin-center shrink-0"
                style={{
                  transform: activeDoc.docType === "certificate" ? "scale(0.66)" : "scale(0.76)",
                }}
              >
                {activeDoc.docType === "offer" ? (
                  <OfferLetterDocument data={activeDoc} />
                ) : (
                  <CertificateDocument data={activeDoc} />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminInternships;
