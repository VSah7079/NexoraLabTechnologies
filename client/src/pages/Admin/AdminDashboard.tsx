import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  HiChatBubbleLeftRight,
  HiEnvelope,
  HiCalendarDays,
  HiCommandLine,
  HiDevicePhoneMobile,
  HiPaintBrush,
  HiDocumentText,
  HiChatBubbleBottomCenterText,
  HiQuestionMarkCircle,
  HiArrowPath,
  HiArrowTopRightOnSquare,
  HiSparkles,
  HiPhone,
  HiGlobeAlt,
  HiExclamationTriangle,
  HiAcademicCap,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import AdminLayout from "./AdminLayout";
import { adminService } from "@/services/admin.service";

interface DashboardStats {
  totalSubmissions: number;
  newLeads: number;
  quotesCount: number;
  contactsCount: number;
  meetingsCount: number;
  brochureCount: number;
  careersCount: number;
  cms?: {
    services?: number;
    products?: number;
    portfolio?: number;
    insights?: number;
    testimonials?: number;
    faqs?: number;
    totalCmsItems?: number;
  };
}

interface RecentLead {
  _id?: string;
  id?: string;
  type: string;
  name: string;
  email: string;
  phone?: string;
  countryCode?: string;
  service?: string;
  meetingTopic?: string;
  roleApplied?: string;
  status?: string;
  createdAt: string;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentActivity, setRecentActivity] = useState<RecentLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [offlineWarning, setOfflineWarning] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setOfflineWarning(false);
    try {
      const res = await adminService.getDashboardStats();
      if (res.success) {
        setStats(res.stats);
        setRecentActivity(res.recentActivity || []);
      }
    } catch {
      setOfflineWarning(true);
      setStats({
        totalSubmissions: 0,
        newLeads: 0,
        quotesCount: 0,
        contactsCount: 0,
        meetingsCount: 0,
        brochureCount: 0,
        careersCount: 0,
        cms: {},
      });
      setRecentActivity([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return (
          <span className="rounded-full bg-[#EEF4FF] border border-[#D8E4FA] text-[#0052FF] px-2.5 py-0.5 text-[10px] font-semibold">
            New Lead
          </span>
        );
      case "contacted":
        return (
          <span className="rounded-full bg-amber-50 border border-amber-200 text-amber-700 px-2.5 py-0.5 text-[10px] font-semibold">
            Contacted
          </span>
        );
      case "converted":
        return (
          <span className="rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 px-2.5 py-0.5 text-[10px] font-semibold">
            Converted
          </span>
        );
      default:
        return (
          <span className="rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] px-2.5 py-0.5 text-[10px] font-semibold">
            {status}
          </span>
        );
    }
  };

  const quickActions = [
    { label: "Visitors & Geo", path: "/admin/visitors", icon: HiGlobeAlt, color: "text-[#0052FF]" },
    { label: "Internships & Certs", path: "/admin/internships", icon: HiAcademicCap, color: "text-[#5B2EFF]" },
    { label: "Services & Ads", path: "/admin/services", icon: HiCommandLine, color: "text-[#00A8FF]" },
    { label: "Portfolio", path: "/admin/portfolio", icon: HiPaintBrush, color: "text-[#5B2EFF]" },
    { label: "SEO Studio", path: "/admin/seo", icon: HiSparkles, color: "text-[#0052FF]" },
    { label: "All Leads", path: "/admin/submissions", icon: HiChatBubbleLeftRight, color: "text-emerald-600" },
  ];

  const cmsLinks = [
    { label: "SEO & Meta Studio", sub: "Titles, descriptions & sitemap", path: "/admin/seo", icon: HiGlobeAlt, count: "Live" },
    { label: "Services & Ads", sub: "Agency divisions & offerings", path: "/admin/services", icon: HiCommandLine, count: stats?.cms?.services ?? 0 },
    { label: "Turnkey Products", sub: "Ready-to-deploy software", path: "/admin/products", icon: HiDevicePhoneMobile, count: stats?.cms?.products ?? 0 },
    { label: "Portfolio Cases", sub: "Client work & ad results", path: "/admin/portfolio", icon: HiPaintBrush, count: stats?.cms?.portfolio ?? 0 },
    { label: "Insights & Blogs", sub: "Engineering & growth posts", path: "/admin/insights", icon: HiDocumentText, count: stats?.cms?.insights ?? 0 },
    { label: "Testimonials", sub: "Synced to Home page", path: "/admin/testimonials", icon: HiChatBubbleBottomCenterText, count: stats?.cms?.testimonials ?? 0 },
    { label: "Website FAQs", sub: "Synced to Home page", path: "/admin/faqs", icon: HiQuestionMarkCircle, count: stats?.cms?.faqs ?? 0 },
  ];

  return (
    <AdminLayout
      nativeLight
      title="Dashboard Overview"
      subtitle="Inbound leads, scheduled calls, and live CMS status."
      badge="Live Operations"
      actionButton={
        <button
          onClick={loadData}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#0052FF] hover:text-[#0052FF] px-4 py-2 text-xs font-semibold text-[#0A0F1F] shadow-sm transition cursor-pointer disabled:opacity-50"
        >
          <HiArrowPath className={`text-[#0052FF] ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      }
    >
      {offlineWarning && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 flex items-center gap-2.5">
          <HiExclamationTriangle className="text-base shrink-0 text-amber-600" />
          <span>
            Backend API could not be reached. Make sure the backend server is
            running on port 8000 (`npm run dev` in `backend/`) and click Refresh.
          </span>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="nx-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>Total Leads</span>
            <HiChatBubbleLeftRight className="text-[#0052FF] text-lg" />
          </div>
          <div className="mt-3 text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tabular-nums">
            {loading ? "—" : stats?.totalSubmissions ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-[#64748B]">All inbound inquiries</p>
        </div>

        <div className="rounded-2xl border border-[#0052FF]/25 bg-[#0052FF] p-5 text-white shadow-[0_14px_30px_-14px_rgba(0,82,255,0.55)]">
          <div className="flex items-center justify-between text-xs font-semibold text-white/85">
            <span>New / Unread</span>
            <HiSparkles className="text-white text-lg" />
          </div>
          <div className="mt-3 text-3xl font-bold text-white font-['Space_Grotesk'] tabular-nums">
            {loading ? "—" : stats?.newLeads ?? 0}
          </div>
          <Link
            to="/admin/submissions?status=new"
            className="mt-1 inline-block text-[11px] font-semibold text-white/95 underline underline-offset-2 hover:text-white"
          >
            Review pending →
          </Link>
        </div>

        <div className="nx-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>Discovery Calls</span>
            <HiCalendarDays className="text-[#00A8FF] text-lg" />
          </div>
          <div className="mt-3 text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tabular-nums">
            {loading ? "—" : stats?.meetingsCount ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-[#64748B]">Scheduled consultations</p>
        </div>

        <div className="nx-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>Quote Requests</span>
            <HiEnvelope className="text-[#5B2EFF] text-lg" />
          </div>
          <div className="mt-3 text-3xl font-bold text-[#0A0F1F] font-['Space_Grotesk'] tabular-nums">
            {loading ? "—" : stats?.quotesCount ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-[#64748B]">Proposals pipeline</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="nx-card p-5">
        <h2 className="text-sm font-bold text-[#0A0F1F] mb-4 font-['Space_Grotesk']">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((qa) => {
            const Icon = qa.icon;
            return (
              <Link
                key={qa.path}
                to={qa.path}
                className="rounded-xl border border-[#E2E8F0] bg-[#F6F8FC] hover:bg-[#EEF4FF] hover:border-[#0052FF]/35 p-3.5 flex flex-col items-center gap-2 text-center transition"
              >
                <Icon className={`text-xl ${qa.color}`} />
                <span className="text-xs font-semibold text-[#0A0F1F]">
                  {qa.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* CMS Health + Recent Inbound Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="nx-card p-5 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-[#EEF2F6]">
            <h3 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
              Website CMS
            </h3>
            <span className="text-[11px] font-mono font-semibold text-[#0052FF]">
              {stats?.cms?.totalCmsItems ?? 0} items
            </span>
          </div>

          <div className="space-y-1.5">
            {cmsLinks.map((c) => {
              const Icon = c.icon;
              return (
                <Link
                  key={c.path}
                  to={c.path}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F6F8FC] transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0052FF]">
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0A0F1F] truncate">
                        {c.label}
                      </p>
                      <p className="text-[10.5px] text-[#64748B] truncate">
                        {c.sub}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-[#475569] shrink-0 ml-2">
                    {c.count}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 nx-card p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#EEF2F6]">
            <div>
              <h3 className="text-sm font-bold text-[#0A0F1F] font-['Space_Grotesk']">
                Recent Inbound Inquiries
              </h3>
              <p className="text-[11px] text-[#64748B]">
                Latest leads from quote, contact, meeting &amp; brochure forms
              </p>
            </div>
            <Link
              to="/admin/submissions"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0052FF] hover:text-[#003FD1]"
            >
              <span>View All</span>
              <HiArrowTopRightOnSquare className="text-xs" />
            </Link>
          </div>

          {recentActivity.length === 0 ? (
            <div className="py-12 text-center space-y-1">
              <p className="text-sm font-semibold text-[#0A0F1F]">
                {loading ? "Loading inquiries..." : "No inquiries yet"}
              </p>
              <p className="text-xs text-[#64748B]">
                New quote, contact, and meeting submissions will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentActivity.map((sub) => (
                <div
                  key={sub._id || sub.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white p-4 space-y-2.5 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#0A0F1F]">
                        {sub.name}
                      </span>
                      <span className="rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 text-[10px] font-mono uppercase text-[#475569]">
                        {sub.type === "career" ? "internship" : sub.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(sub.status || "new")}
                      <span className="text-[11px] text-[#64748B]">
                        {new Date(sub.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs space-y-0.5">
                    <a href={`mailto:${sub.email}`} className="text-[#0052FF] font-medium hover:underline">
                      {sub.email}
                    </a>
                    {(sub.service || sub.meetingTopic || sub.roleApplied) && (
                      <p className="text-[#334155] font-medium">
                        {sub.service || sub.meetingTopic || sub.roleApplied}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0]">
                    {sub.type === "career" && (
                      <Link
                        to="/admin/internships"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-[#5B2EFF] transition"
                      >
                        <HiAcademicCap />
                        <span>Manage Internship</span>
                      </Link>
                    )}
                    {sub.phone && (
                      <a
                        href={`https://wa.me/${(sub.countryCode || "+91").replace(/\+/g, "")}${sub.phone.replace(/[^0-9]/g, "")}?text=Hi%20${encodeURIComponent(sub.name)},%20thank%20you%20for%20contacting%20NexoraLab%20Technologies.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 transition"
                      >
                        <FaWhatsapp />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    <a
                      href={`mailto:${sub.email}?subject=Regarding%20your%20inquiry%20with%20NexoraLab%20Technologies`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E4FA] bg-[#EEF4FF] hover:bg-[#DCE9FF] px-2.5 py-1 text-xs font-semibold text-[#0052FF] transition"
                    >
                      <HiEnvelope />
                      <span>Email</span>
                    </a>
                    {sub.phone && (
                      <a
                        href={`tel:${sub.phone}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#334155] transition"
                      >
                        <HiPhone />
                        <span>Call</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
